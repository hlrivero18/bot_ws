import { addKeyword, EVENTS } from "@builderbot/bot";
import welcomeFlow from './welcome.flow.js';
import createFolder from "../services/documentControllerGoogle/createFolder.js";

const cuilOptionFlow = addKeyword(EVENTS.ACTION)
    .addAnswer(
        "Seleccione su CUIL ingresando el *número* correspondiente de la lista proporcionada.",
        { capture: true },
        async (ctx, { state, fallBack, gotoFlow, flowDynamic }) => {

            const cuils = JSON.parse(await state.get('cuils_encontrados'));
            const userSelection = parseInt(ctx.body.trim());

            if (!cuils || isNaN(userSelection) || userSelection < 1 || userSelection > cuils.length) {
                return fallBack(
                    '❌ Selección inválida. Por favor, ingresa el número (1, 2, etc.) que corresponde a tu CUIL.'
                );
            }

            const cuilElegido = cuils[userSelection - 1];
            await state.update({ cuil: String(cuilElegido) });
            await state.update({ cuils_encontrados: null });
            const cuilFolder = await createFolder(cuilElegido);
            await state.update({ cuilFolderId: cuilFolder.id });

            await flowDynamic([
                { body: `✅ Entendido. Has seleccionado el CUIL *${cuilElegido}*.` }
            ]);
            return gotoFlow(welcomeFlow);
        }
    );

export default cuilOptionFlow;
