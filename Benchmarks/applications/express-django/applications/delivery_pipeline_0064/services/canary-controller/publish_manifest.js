// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function publishManifest(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const memo = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + memo, "data");
  res.json({ done: true });
}

module.exports = { publishManifest };
