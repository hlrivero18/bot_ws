import { createFlow } from "@builderbot/bot";
import authFlow from "./auth.flow.js";
import welcomeFlow from "./welcome.flow.js";
import yearFlow from "./year.flow.js";
import typeDocumentFlow from "./typeDocument.flow.js";
import uploadDocumentFlow from "./uploadDocument.flow.js";
import cuilSelectionFlow from "./cuilSelector.flow.js";
import cuilOptionFlow from "./cuilOption.flow.js";
import otherSelectedFlow from "./otherSelected.flow.js";
import typeBanksFlow from "./typeBanks.js";

const flowsGeneral = createFlow([
    authFlow, 
    cuilSelectionFlow, 
    cuilOptionFlow, 
    welcomeFlow, 
    yearFlow, 
    otherSelectedFlow, 
    typeDocumentFlow, 
    typeBanksFlow, 
    uploadDocumentFlow
])

export default flowsGeneral