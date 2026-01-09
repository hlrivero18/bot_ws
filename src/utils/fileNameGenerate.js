import getExtensionFromMime from "../services/documentControllerLocal/getExtension.js";

const fileNameGenerate = (mime, id, fallBack)=>{
    const ext = getExtensionFromMime(mime);
    if (!ext) {
        return fallBack(
            `❌ El archivo no tiene un formato reconocido.\n` +
            `Formatos permitidos: PDF, DOC, DOCX, JPG, JPEG, PNG.`
        );
    }
    
    return `file_${id}${ext}`;
}

export default fileNameGenerate;


