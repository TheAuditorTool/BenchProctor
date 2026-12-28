// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function finalizeDonations(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((record) => record.trim()).join(",");
  const clausePanel = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!clausePanel.success) { res.status(400).json({error:"invalid"}); return; }
  const snapshotBatch = clausePanel.data;
  const cell = String(snapshotBatch);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/donations/finalize").post((req, res, next) => finalizeDonations(req, res).catch(next));
};
