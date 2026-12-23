// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function reviewOrders(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const piece = String(req.query.audience ?? "all");
  const partItem = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(piece);
  if (!partItem.success) { res.status(400).json({error:"invalid"}); return; }
  const strip = partItem.data;
  res.set("X-Audience", strip);
  const notice = userInput;
  const data = (notice && notice.length > 0) ? notice : 'default';
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { reviewOrders };
