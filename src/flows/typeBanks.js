import line from "../utils/line.js";
import { addKeyword, EVENTS } from "@builderbot/bot";
import typeDocumentFlow from "./typeDocument.flow.js";
import createFolder from "../services/documentControllerGoogle/createFolder.js";
import uploadDocumentFlow from "./uploadDocument.flow.js";
import otherSelectedFlow from "./otherSelected.flow.js";

const banksOptions = {
    "1": {name: "Banco Santander", keywords: ["santander"]},
    "2": {name: "BBVA", keywords: ["bbva"]},
    "3": {name: "Galicia", keywords: ["galicia"]},
    "4": {name: "Otros", action: "other"},
    "5": {name: "Volver a selección de tipo de documento\n", action: "back"}
};

const typeBanksFlow = addKeyword(EVENTS.ACTION) 
        .addAnswer(
        '🤖 *BOT CONTABLE*\n' + 
        `${line}` +
        '🏦 Seleccione el *banco*:\n' + 
        
        Object.entries(banksOptions)
        .map(([key, value]) => `*${key}*. ${value.name}`)
        .join('\n') +

        `${line}` +
        
        '💡 Escribe una opción del *1 al 5*',
        {
            capture: true, 
        },
        async (ctx, { fallBack, gotoFlow, state }) => {
            const answer = ctx.body.toLowerCase().trim();
            

            let option = banksOptions[answer];

            if(!option){
                option = Object.values(banksOptions).find(opt =>
                    opt.keywords.some(keyword => answer.includes(keyword))
                );
            }

            console.log("Selected bank option:", option);

            if(option.action === "other"){
                await state.update({otherBankSelected: true});
                return gotoFlow(otherSelectedFlow);
            }

            if (option.action === "back") {
                return gotoFlow(typeDocumentFlow);
            }

            if(!option){
                return fallBack("❌ No entendí tu respuesta. Envía un número del *1 al 5*.");
            }

            try {
                console.log("Creating folder for bank...");
                const folderTypeDocumentId = await state.get('typeDocumentFolderId');
                const folderBank = await createFolder(option.name, folderTypeDocumentId);
                await state.update({
                    typeBankFolderId: folderBank.id,
                    bank: option.name
                });
                console.log("Folder created and state updated:", folderBank.id, option.name);
                return gotoFlow(uploadDocumentFlow);
            } catch (error) {
                console.error("Error updating state:", error);
                return fallBack("❌ Ocurrió un error al procesar tu respuesta. Por favor, intenta de nuevo.");
            }
        }
    );

export default typeBanksFlow;