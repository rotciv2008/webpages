/**
 * Google Apps Script para AYNI WEB (scripts/google-apps-script.gs)
 * Este archivo se copia y publica únicamente en Google Apps Script (script.google.com).
 * NO es necesario subirlo a tu hosting web; se incluye aquí solo como respaldo del código.
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const rootFolderName = "WebSites";
    const projectId = String(data.projectId || "SIN-ID").replace(/[\\/:*?"<>|]/g, "-");

    const rootFolder = getOrCreateFolder_(null, rootFolderName);
    const projectFolder = getOrCreateFolder_(rootFolder, projectId);

    const mdFileName = data.fileName || `${projectId}.md`;
    saveOrReplaceTextFile_(projectFolder, mdFileName, data.markdown || "", "text/markdown");

    const photos = Array.isArray(data.photos) ? data.photos : [];
    photos.forEach((photo, index) => {
      if (!photo.dataUrl) return;
      const parts = photo.dataUrl.split(",");
      const mimeMatch = parts[0].match(/data:(.*?);base64/);
      const mimeType = mimeMatch ? mimeMatch[1] : (photo.mimeType || "image/jpeg");
      const ext = mimeType.split("/")[1] || "jpg";
      const baseCode = photo.code || `foto${index + 1}`;
      const targetName = `${baseCode}.${ext}`;

      const bytes = Utilities.base64Decode(parts[1]);
      const blob = Utilities.newBlob(bytes, mimeType, targetName);
      saveOrReplaceBlob_(projectFolder, targetName, blob);
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, projectId: projectId }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const projectId = String(params.projectId || "").replace(/[\\/:*?"<>|]/g, "-").trim();
    if (!projectId) {
      return jsonResponse_({ ok: false, error: "Debes indicar el parámetro projectId." });
    }

    const rootIter = DriveApp.getFoldersByName("WebSites");
    if (!rootIter.hasNext()) {
      return jsonResponse_({ ok: false, error: "No existe la carpeta WebSites en Google Drive." });
    }
    const rootFolder = rootIter.next();

    const subIter = rootFolder.getFoldersByName(projectId);
    if (!subIter.hasNext()) {
      return jsonResponse_({ ok: false, error: `No se encontró la carpeta "${projectId}" dentro de WebSites.` });
    }
    const projectFolder = subIter.next();

    let markdownContent = "";
    const photosInfo = [];
    const files = projectFolder.getFiles();

    while (files.hasNext()) {
      const file = files.next();
      if (file.isTrashed()) continue;
      const name = file.getName();
      const mimeType = file.getMimeType() || "";
      const sizeBytes = file.getSize() || 0;

      if (name.toLowerCase().endsWith(".md")) {
        markdownContent = file.getBlob().getDataAsString("UTF-8");
      } else if (mimeType.startsWith("image/") || /^foto\d+/i.test(name)) {
        photosInfo.push({
          name: name,
          format: mimeType || (name.split(".").pop() || "").toUpperCase(),
          sizeBytes: sizeBytes
        });
      }
    }

    return jsonResponse_({
      ok: true,
      projectId: projectId,
      markdown: markdownContent,
      photos: photosInfo
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  }
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateFolder_(parentFolder, folderName) {
  const iter = parentFolder ? parentFolder.getFoldersByName(folderName) : DriveApp.getFoldersByName(folderName);
  if (iter.hasNext()) {
    return iter.next();
  }
  return parentFolder ? parentFolder.createFolder(folderName) : DriveApp.createFolder(folderName);
}

function saveOrReplaceTextFile_(folder, fileName, content, mimeType) {
  const existing = folder.getFilesByName(fileName);
  while (existing.hasNext()) {
    existing.next().setTrashed(true);
  }
  folder.createFile(fileName, content, mimeType);
}

function saveOrReplaceBlob_(folder, fileName, blob) {
  const existing = folder.getFilesByName(fileName);
  while (existing.hasNext()) {
    existing.next().setTrashed(true);
  }
  folder.createFile(blob);
}
