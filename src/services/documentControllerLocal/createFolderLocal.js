import axios from "axios";
import fs from "fs";
import path from "path";
import * as dotenv from "dotenv";
import sanitizeName from "../../utils/satinizeName.js";
dotenv.config();

async function createFolderLocal(url, filename, cuilFolder, yearFolder, typeDocumentFolder, bankFolder = null) {
    try {

        // Carpeta raíz ./temp
        const rootPath = path.resolve("temp");

        // Construcción de estructura y validación de nombres de capretas
        const cuilPath = path.join(rootPath, sanitizeName(cuilFolder));
        const yearPath = path.join(cuilPath, sanitizeName(yearFolder));
        const documentPath = path.join(yearPath, sanitizeName(typeDocumentFolder));
        const bankPath = bankFolder ? path.join(documentPath, sanitizeName(bankFolder)) : documentPath;

        // Crear carpetas
        fs.mkdirSync(bankPath, { recursive: true });

        //Definición de nombre de archivo unico
        const timestamp = Date.now();
        const ext = path.extname(filename);
        const base = path.basename(filename, ext);
        const uniqueFilename = `${base}_${timestamp}${ext}`;

        // Ruta final del archivo
        const filePath = path.join(bankPath, uniqueFilename);

        // Descargar archivo desde WhatsApp
        const response = await axios({
            url,
            method: "GET",
            responseType: "stream",
            headers: {
                Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
            },
        });

        // Guardar archivo 
        await new Promise((resolve, reject) => {
            const writer = fs.createWriteStream(filePath);
            response.data.pipe(writer);
            writer.on("finish", resolve);
            writer.on("error", reject);
        });

        return {
            success: true,
            message: "Documento guardado con éxito",
            filePath,
            documentPath,
        };

    } catch (error) {
        console.error("Error al crear carpeta o descargar archivo:", error);
        return {
            success: false,
            message: "Error al guardar documento",
            error: error.message,
        };
    }
}

export default createFolderLocal;