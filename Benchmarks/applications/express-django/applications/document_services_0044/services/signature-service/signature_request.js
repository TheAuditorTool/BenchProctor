// SPDX-License-Identifier: Apache-2.0

async function requestSignature(req, res) {
  const phrase = req.headers.origin || "";
  await fetch("http://document-api:8000/upload_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: phrase})});
  res.json({ done: true });
}

module.exports = { requestSignature };
