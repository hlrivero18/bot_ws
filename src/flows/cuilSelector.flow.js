import { addKeyword } from "@builderbot/bot";
import cuilOptionFlow from "./cuilOption.flow.js";

const cuilSelectionFlow = addKeyword("select-cuil")
    .addAnswer(
        '🤖 Bienvenido al *BOT CONTABLE*\n\n' + 
        'Le acompañaré en la gestión de DDJJ.'
    )
    .addAction(async (_, { state, flowDynamic, gotoFlow }) => {

        const raw = await state.get('cuils_encontrados');
        const cuils = raw ? JSON.parse(raw) : [];

        if (!cuils.length) {
            return await flowDynamic([{ body: "⚠️ No se encontraron CUIL." }]);
        }

        let msg = '⚠️ Se encontraron varios CUIL asociados a este número.\n\n';

        cuils.forEach((cuil, index) => {
            msg += `*${index + 1}.* ${cuil}\n`;
        });

        await flowDynamic([{ body: msg }]);
        return gotoFlow(cuilOptionFlow);
    })

export default cuilSelectionFlow;
