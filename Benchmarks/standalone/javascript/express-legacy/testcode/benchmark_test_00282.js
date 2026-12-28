// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function activatePlans(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(req.query.city ?? "none");
  const listingLeaf = /^[=+\-@\t\r]/.test(String(record)) ? "'" + String(record) : String(record);
  const segment = '"' + listingLeaf.replace(/"/g, '""') + '"';
  const outline = [segment, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", outline + "\n");
  const noteUnit = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = noteUnit.value;
  const cardLine = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!cardLine.success) { res.status(400).json({error:"invalid"}); return; }
  const segmentLot = cardLine.data;
  const cell = String(segmentLot);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { activatePlans };
