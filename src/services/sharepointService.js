
const axios = require("axios");
require("dotenv").config();

const tenantId = process.env.AZURE_TENANT_ID;
const clientId = process.env.AZURE_CLIENT_ID;
const clientSecret = process.env.AZURE_CLIENT_SECRET;
const siteId = process.env.SHAREPOINT_SITE_ID;   // ID del sitio en SharePoint
const driveId = process.env.SHAREPOINT_DRIVE_ID; // ID de la librería de documentos


async function getAccessToken() {
  const url = `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`;

  const params = new URLSearchParams();
  params.append("grant_type", "client_credentials");
  params.append("client_id", clientId);
  params.append("client_secret", clientSecret);
  params.append("scope", "https://graph.microsoft.com/.default");

  const res = await axios.post(url, params);
  return res.data.access_token;
}

/**
 * 📤 Subir archivo a SharePoint
 * @param {Buffer} buffer - contenido del archivo en memoria
 * @param {string} fileName - nombre con el que se guardará en SharePoint
 */
async function uploadFile(buffer, fileName) {
  try {
    const token = await getAccessToken();

    // Endpoint de Microsoft Graph para subir a la librería de documentos
    const uploadUrl = `https://graph.microsoft.com/v1.0/sites/${siteId}/drives/${driveId}/root:/${fileName}:/content`;

    const res = await axios.put(uploadUrl, buffer, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/octet-stream"
      }
    });

    return {
      id: res.data.id,
      name: res.data.name,
      webUrl: res.data.webUrl // 🔹 URL de acceso al archivo en SharePoint
    };

  } catch (err) {
    console.error("❌ Error subiendo archivo a SharePoint:", err.response?.data || err.message);
    throw new Error("No se pudo subir el archivo a SharePoint");
  }
}

module.exports = {
  uploadFile
};
