// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function reassignVisits(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(field)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", field);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { reassignVisits };
