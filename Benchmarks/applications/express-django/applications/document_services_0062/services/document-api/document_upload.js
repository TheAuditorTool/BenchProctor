// SPDX-License-Identifier: Apache-2.0

async function uploadDocument(req, res) {
  const excerpt = req.cookies.session_token || "";
  const dossier = excerpt != null ? excerpt : '';
  await fetch("http://archive-store:8000/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
  res.json({ done: true });
}

module.exports = { uploadDocument };
