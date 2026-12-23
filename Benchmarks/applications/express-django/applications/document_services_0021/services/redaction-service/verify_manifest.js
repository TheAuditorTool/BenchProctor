// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function verifyManifest(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const dossier = lines.join("\n");
  const axios = require("axios");
  const outbound = { method: "get", url: String(dossier), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { verifyManifest };
