// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rotateSummary(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  let persona;
  try { persona = JSON.parse(note).value || note; }
  catch (e) { persona = note; }
  const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  const axios = require("axios");
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { rotateSummary };
