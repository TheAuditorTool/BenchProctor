// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function settleProposals(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(req.query.audience ?? "all");
  const segmentColumn = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(excerpt);
  if (!segmentColumn.success) { res.status(400).json({error:"invalid"}); return; }
  const field = segmentColumn.data;
  res.set("X-Audience", field);
  const notice = userInput;
  const data = (notice && notice.length > 0) ? notice : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { settleProposals };
