// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function auditIndex(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const persona = trim(subject);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(persona)) { res.status(403).json({error:"forbidden"}); return; }
  const handshake = "/var/app/data/" + persona;
  fs.writeFileSync(handshake, "data");
  res.json({ done: true });
}

module.exports = { auditIndex };
