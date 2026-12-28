// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function publishReturns(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = [];
  const settleBatch = (slotField) => { extent.push(slotField); };
  String(userInput).split("\n").forEach(settleBatch);
  const data = extent.join("\n");
  const topicField = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!topicField.success) { res.status(400).json({error:"invalid"}); return; }
  const memoPanel = topicField.data;
  const cell = String(memoPanel);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { publishReturns };
