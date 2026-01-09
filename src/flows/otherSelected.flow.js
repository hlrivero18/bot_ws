import { addKeyword, EVENTS } from "@builderbot/bot";
import uploadDocumentFlow from "./uploadDocument.flow.js";
import line from "../utils/line.js";
import yearValidate from "../utils/numberVerify.js";  
import nameBankValidate from "../utils/nameBankValidate.js";  
import typeDocumentFlow from "./typeDocument.flow.js";
import createFolder from "../services/documentControllerGoogle/createFolder.js";

const otherSelectedFlow = addKeyword(EVENTS.ACTION)
    .addAnswer(
        '🤖 *BOT CONTABLE*\n' + 
        `${line}` +
        `Describe la opción que desea seleccionar.\n`,
        { capture: true },
        async (ctx, { state, fallBack, gotoFlow }) => { 
            const answer = ctx.body.trim();
            const otherBankSelected = await state.get('otherBankSelected');
            const otherYearSelected = await state.get('otherYearSelected');
            
            if(otherBankSelected){
                if (!nameBankValidate(answer, fallBack)) {
                    return; 
                }
                const folderTypeDocumentId = await state.get('typeDocumentFolderId');
                const folderBank = await createFolder(answer, folderTypeDocumentId);
                await state.update({ 
                    typeBankFolderId: folderBank.id, 
                    bank: answer, 
                    otherBankSelected: false });
                return gotoFlow(uploadDocumentFlow);
            }

            if(otherYearSelected){
                if (!yearValidate(answer)) {
                    return fallBack("❌ Año inválido. Por favor, ingresa un año válido.");
                }
                const cuilFolderId = await state.get('cuilFolderId');
                const yearFolder = await createFolder(answer, cuilFolderId);
                await state.update({ 
                    year: answer, 
                    yearFolderId: yearFolder.id, 
                    otherYearSelected: false 
                });
                return gotoFlow(typeDocumentFlow);
            }

            return fallBack("❌ No entendí tu respuesta. Por favor, inténtalo de nuevo.");
        }
    )

export default otherSelectedFlow