// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function mergeManifest(req, res) {
  const transcript = req.body || "";
  const fields = new Map([["value", String(transcript)]]);
  const persona = fields.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ done: true });
}

module.exports = { mergeManifest };
