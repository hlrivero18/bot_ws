import { addKeyword } from "@builderbot/bot";
//import User from "../database/models/user.js";
import userLogin from "../services/usuarios/index.js";

const authFlow = addKeyword(['hola', 'hi', 'empezar'])
    .addAction(
        async(ctx, { fallBack, gotoFlow, state }) => {
            await userLogin(ctx.from, fallBack, gotoFlow, state);
        }
    )

export default authFlow