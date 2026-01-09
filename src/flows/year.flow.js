import line from "../utils/line.js";
import { addKeyword, EVENTS } from "@builderbot/bot";
import createFolder from "../services/documentControllerGoogle/createFolder.js";
import typeDocumentFlow from "./typeDocument.flow.js";
import otherSelected from "./otherSelected.flow.js";

const yearOptions = {
    "1": "2026",
    "2": "2025",
    "3": "2024",
    "4": "2023",
    "5": "2022"
};

const yearFlow = addKeyword(EVENTS.ACTION) 
        .addAnswer(
        '🤖 *BOT CONTABLE*\n' + 
        `${line}` +
        '🗓️ Seleccione el año que corresponde el documento\n' + 
        
        Object.entries(yearOptions)
        .map(([key, year]) => `*${key}*. ${year}`)
        .join('\n') + '\n' +
        '*6*. Otra opción\n' +
        '*7*. Salir\n' +

        `${line}` +
        
        '💡 Escribe una opción del 1 al 7',
        {
            capture: true, 
        },
        async (ctx, { fallBack, gotoFlow, state, endFlow }) => {
            const answer = ctx.body.toLowerCase().trim();
            const cuilFolderId = await state.get('cuilFolderId');

            if (answer === '6') {
                await state.update({ otherYearSelected: true });
                return gotoFlow(otherSelected)
            }

            if (answer === '7') {
                return endFlow('Gracias por usar el BOT CONTABLE. ¡Hasta luego! 👋');
            }

            if(yearOptions[answer]){
                let selectYear = yearOptions[answer];

                const yearFolder = await createFolder(selectYear, cuilFolderId);
                await state.update({ 
                    yearFolderId: yearFolder.id, 
                    year: yearFolder.name 
                });

                return gotoFlow(typeDocumentFlow);
            }
            

            
            return fallBack('❌ Lo siento, no entendí tu respuesta. Por favor, envíame el número **1**, **2**, o **3**.');
        }
    );

export default yearFlow;