// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function cancelTours(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const title = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(title)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", title);
  const cell = String(userInput);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { cancelTours };
