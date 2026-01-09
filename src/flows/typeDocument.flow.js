import line from "../utils/line.js";
import { addKeyword } from "@builderbot/bot";
import createFolder from "../services/documentControllerGoogle/createFolder.js";
import yearFlow from "./year.flow.js";
import uploadDocumentFlow from "./uploadDocument.flow.js";
import typeBanksFlow from "./typeBanks.js";

const DOCUMENT_OPTIONS = {
    "1": { name: "Resumen_Bancario", action: "other", keywords: ["resumen", "bancario"] },
    "2": { name: "Realización_de_Inversiones", keywords: ["inversiones", "inversion"] },
    "3": { name: "Adquisición_o_Venta_de_Propiedades", keywords: ["propiedades", "venta", "vehículos"] },
    "4": { name: "Otra_documentación_no_clasificada", keywords: ["otra", "documentacion"] },
    "5": { action: "back" }
};

const typeDocumentFlow = addKeyword(['empezar']) 
        .addAnswer(
        '🤖 *BOT CONTABLE*\n' + 
        `${line}` +
        '📄 Seleccione el tipo de documento a subir\n' + 
        
        '*1*. Resumen bancario / Saldo de cuentas\n' + 
        '*2*. Realización de Inversiones / Detalle de operaciones\n' + 
        '*3*. Adquisición o Venta de Propiedades/Vehículos\n' + 
        '*4*. Otra documentación no clasificada\n' + 
        '*5*. Volver a selección de año\n' + 

        `${line}` +
        
        // Instrucción
        '💡 Escribe una opción del 1 al 5',
        {
            capture: true, 
        },
        async (ctx, { fallBack, gotoFlow, state }) => {
            const answer = ctx.body.toLowerCase().trim();
            const folderYearId = await state.get('yearFolderId');

            let option = DOCUMENT_OPTIONS[answer];

            if(!option){
                 option = Object.values(DOCUMENT_OPTIONS).find(opt =>
                    opt.keywords?.some(k => answer.includes(k))
                );
            }

            if(option.action === "other"){
                const folder = await createFolder(option.name, folderYearId);
                await state.update({typeDocumentFolderId: folder.id, typeDocument: folder.name})
                return gotoFlow(typeBanksFlow);
            }

            if (option.action === "back") {
                return gotoFlow(yearFlow);
            }

            if (!option) {
                return fallBack("❌ No entendí tu respuesta. Envía un número del **1 al 5**.");
            }
            
            try {
                const folder = await createFolder(option.name, folderYearId);

                await state.update({
                    typeDocumentFolderId: folder.id,
                    typeDocument: folder.name
                });

                return gotoFlow(uploadDocumentFlow);

            } catch (err) {
                console.error("Error creando carpeta:", err);
                return fallBack("⚠️ Hubo un problema creando tu carpeta, prueba de nuevo.");
            }
        }
    );

export default typeDocumentFlow;