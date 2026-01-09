import line from "../utils/line.js";
import { addKeyword, EVENTS } from "@builderbot/bot";
import yearFlow from "./year.flow.js";


import createFolderLocal from "../services/documentControllerLocal/createFolderLocal.js";
import validateFileExtension from "../services/validateExt/validateExt.js";
import uploadFile from "../services/documentControllerGoogle/uploadFile.js";
import sanitizeName from "../utils/satinizeName.js";
import sizeValidate from "../utils/sizeValidate.js";
import fileNameGenerate from "../utils/fileNameGenerate.js";

const uploadDocumentFlow = addKeyword(EVENTS.DOCUMENT) 
    .addAnswer(
        '🤖 *BOT CONTABLE*\n' + 
        `${line}` +
        '📁📄 Envia el documento que deseas subir\n' + 
        `${line}` +
        '*Formatos de Archivo Permitidos:*\n' +
        '  - 📁 Documentos: *PDF* (Recomendado) y *DOCX*.\n' +
        '  - 📸 Imágenes: *JPG* o *PNG* (solo para documentos escaneados).\n\n',
        {
            capture: true, 
        },
        async (ctx, { state, fallBack }) => {
            //Validar si llego un archivo
            if (!ctx.url || !ctx.fileData) {
                return fallBack(
                    '❌ No pude procesar el archivo.\n' +
                    'Por favor vuelve a enviarlo.'
                );
            }

            //Validar tamaño del archivo
            sizeValidate(ctx.fileData.file_size, fallBack)

            //Validar y generar nombre del archivo
            let filename = ctx.fileData.filename || ctx.file_name || null;
            const mime = ctx.fileData.mime_type;

            if (!filename) {
                filename = fileNameGenerate(mime, ctx.fileData.id, fallBack)
            }

            filename = sanitizeName(filename);

            //Validamos la extensión del archivo
            if(!validateFileExtension(filename)){
                return fallBack(
                    '🤖 *BOT CONTABLE*\n' + 
                    `${line}` + 
                    `❌ El formato de archivo no es válido. Por favor, envía un documento en uno de los siguientes formatos: PDF, DOC, DOCX, JPG, JPEG, PNG.`
                )
            }
            
            try {
                //Guardado local
                const bank = await state.get('bank');
                const year = await state.get('year');
                const cuil = await state.get('cuil');
                const typeDocument = await state.get('typeDocument');

                let localSave = await createFolderLocal(
                    ctx.url,
                    filename,
                    cuil,
                    year,
                    typeDocument,
                    bank || null
                );
                console.log('Archivo subido al servidor local:', localSave);
                await state.update({ bank: null });


                //Guardado en Drive
                const typeDocumentFolderId = await state.get('typeDocumentFolderId');
                const typebankFolderId = await state.get('typeBankFolderId');
                const parentId = typebankFolderId || typeDocumentFolderId;

                try {
                    const googleSave = await uploadFile(localSave.filePath, filename, parentId);
                    console.log('Archivo subido al drive: ', googleSave)
                } catch (error) {
                    console.log("Error de google drive: ",error)
                }
                
                await state.update({typeBankFolderId: null});

            } catch (error) {
                console.log('Error al subir el archivo:', error);
                return fallBack(
                    '🤖 *BOT CONTABLE*\n' + 
                    `${line}` + 
                    `❌ Hubo un error al guardar su documento. Por favor, intente nuevamente más tarde.`
                )
            }
        }
    ).addAnswer(
        '🤖 *BOT CONTABLE*\n' + 
        `${line}` + 
        `✅ Su documento se ha guardado correctamente`
    ).addAnswer(
        '¿Deseas subir otro documento? 📄📁\n\n' +
        '*1*. Sí\n' +
        '*2*. No, finalizar\n\n',
        {
            capture: true,
        },
        async (ctx, { endFlow, gotoFlow, fallBack }) => {
            const answer = ctx.body.toLowerCase().trim();
            if (answer === '1' || answer.includes('sí')) {
                return gotoFlow(yearFlow);
            }
            if (answer === '2' || answer.includes('no')) {
                return endFlow('¡Gracias! Si necesitas subir más documentos, no dudes en contactarme. ¡Hasta luego! 👋');
            }
            return fallBack('❌ Lo siento, no entendí tu respuesta. Por favor, envíame el número *1* o *2*.');
        }
    );

export default uploadDocumentFlow;