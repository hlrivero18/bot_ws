import userValidateAsync from "../../repository/Users/index.js"
import welcomeFlow from "../../flows/welcome.flow.js"
import cuilSelectionFlow from "../../flows/cuilSelector.flow.js"
import createFolder from "../documentControllerGoogle/createFolder.js";

const userLogin = async (phone, fallBack, gotoFlow, state) => {
    try {
        const res = await userValidateAsync(phone, state);

        if (!res) {
            return fallBack(
                '❌ Su número no es válido en el sistema \n\n' + 
                'Contacte a atención al cliente +123455678'
            );
        }

        if (Array.isArray(res) && res.length > 1) {
            return gotoFlow(cuilSelectionFlow);
        }

        const cuilElegido = Array.isArray(res) ? res[0] : res;
        await state.update({ cuil: cuilElegido })

        const cuilFolder = await createFolder(cuilElegido);
        await state.update({ cuilFolderId: cuilFolder.id });

        return gotoFlow(welcomeFlow);

    } catch (e) {
        console.log(e);
        return fallBack('🔃 El sistema se encuentra en mantenimiento');
    }
};

export default userLogin