import { google } from "googleapis";
import fs from "fs";
//import auth from "../google/auth.js";
import oAuth2Client from "../google/oauth.js";
import * as dotenv from "dotenv";
dotenv.config();

async function uploadFile(filePath, fileName, parentId = process.env.DRIVE_PARENTFOLDER_ID) {
  const drive = google.drive({ version: "v3", auth: oAuth2Client});

  const fileMetadata = {
    name: fileName,
    ...(parentId && { parents: [parentId] }),
  };

  const media = {
    body: fs.createReadStream(filePath),
  };

  const file = await drive.files.create({
    resource: fileMetadata,
    media,
    fields: "id, name, mimeType",
    supportsAllDrives: false,
  });

  return file.data;
}

export default uploadFile;
