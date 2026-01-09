import fs from 'fs';
import readline from 'readline';
import { google } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/drive.file'];
const TOKEN_PATH = 'token.json';

const authorize = async () => {
  // Leer credenciales OAuth
  const credentials = JSON.parse(fs.readFileSync('oauth-client1.json', 'utf8'));
  const { client_secret, client_id, redirect_uris } = credentials.installed;

  // Crear cliente OAuth2
  const oAuth2Client = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );

  // Generar URL de autenticación
  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: SCOPES,
    prompt: "consent"
  });

  console.log('Autoriza esta app visitando este URL:\n', authUrl);

  // Leer el código que pega el usuario
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('Ingresa el código aquí: ', async (code) => {
    rl.close();

    try {
      const { tokens } = await oAuth2Client.getToken(code);

      // Guardar token en token.json
      fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2));
      console.log('Token guardado en:', TOKEN_PATH);
    } catch (err) {
      console.error('Error obteniendo el token', err);
    }
  });
};

authorize();
