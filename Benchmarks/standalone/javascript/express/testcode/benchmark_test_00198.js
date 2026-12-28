// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function rescheduleDrivers(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const item = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!item.success) { res.status(400).json({error:"invalid"}); return; }
  const stripRow = item.data;
  const cell = String(stripRow);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { rescheduleDrivers };
