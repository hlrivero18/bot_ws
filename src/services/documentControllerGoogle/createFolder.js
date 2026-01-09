import { google } from "googleapis";
import * as dotenv from "dotenv";
// import auth from "../google/auth.js";
import oAuth2Client from "../google/oauth.js";

dotenv.config();


async function createFolder(name, parentId = process.env.DRIVE_PARENTFOLDER_ID) {
    const drive = google.drive({ version: "v3", auth: oAuth2Client });

    // Primero busca si ya existe la carpeta
    const queryParts = [
      `name='${name.replace(/'/g, "\\'")}'`,
      `mimeType='application/vnd.google-apps.folder'`,
      `trashed=false`,
    ];

    if (parentId) {
      queryParts.push(`'${parentId}' in parents`);
    }

    const query = queryParts.join(" and ");

    const searchRes = await drive.files.list({
      q: query,
      fields: "files(id, name)",
      spaces: "drive",
    });

    if (searchRes.data.files.length > 0) {
      return searchRes.data.files[0];
    }

    // si no existe la crea
    const fileMetadata = {
      name,
      mimeType: "application/vnd.google-apps.folder",
      ...(parentId && { parents: [parentId] }),
    };

    const folder = await drive.files.create({
      resource: fileMetadata,
      fields: "id, name",
    });

    return folder.data;
}

export default createFolder;