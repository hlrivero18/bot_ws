import axios from "axios";
import fs from "fs";
import * as dotenv from "dotenv";
dotenv.config();

async function saveLocalDocument(url, filename, parentId) {
    if (!fs.existsSync('./temp')) {
        fs.mkdirSync('./temp');
    }

    const tempPath = `./temp/${filename}`;

  // Descargar archivo desde WhatsApp
    const response = await axios({
        url,
        method: "GET",
        responseType: "stream",
        headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
        },
    });


    // Guardarlo en el local
    await new Promise((resolve, reject) => {
        const writer = fs.createWriteStream(tempPath);
        response.data.pipe(writer);
        writer.on("finish", resolve);
        writer.on("error", reject);
    });

    // Subirlo a Google Drive (usando tu función)
    //const driveFile = await uploadFile(tempPath, filename, parentId);

    // Borrar archivo temporal
    //fs.unlinkSync(tempPath);

    //return driveFile;

    return "Documento guardado con exito"
}

export default saveLocalDocument;
