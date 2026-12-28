// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function activateLeases(req, res) {
  const userInput = req.headers.referer || "";
  const record = new Map([["value", String(userInput)]]);
  const data = record.get("value") ?? "";
  if (!/[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/leases/activate").post((req, res, next) => activateLeases(req, res).catch(next));
};
