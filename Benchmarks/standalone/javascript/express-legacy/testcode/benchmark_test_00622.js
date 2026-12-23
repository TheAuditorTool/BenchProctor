// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function reserveInspections(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(piece))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", piece);
  const sectionStrip = String(userInput);
  const strip = [];
  let excerpt = 0;
  while (excerpt < sectionStrip.length) { strip.push(sectionStrip.slice(excerpt, excerpt + 4096)); excerpt += 4096; }
  const data = strip.join('');
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { reserveInspections };
