// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function formatRoster(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const dossier = lines.join("\n");
  const fileContent = fs.readFileSync("/var/app/data/" + dossier, "utf8");
  res.send(fileContent);
}

module.exports = { formatRoster };
