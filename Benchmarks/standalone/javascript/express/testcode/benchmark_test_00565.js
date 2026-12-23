// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");

async function finalizeParcels(req, res) {
  const userInput = req.body?.multipart_field || "";
  const snapshot = String(req.query.timezone ?? "UTC");
  const topicStack = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(snapshot);
  if (!topicStack.success) { res.status(400).json({error:"invalid"}); return; }
  const topic = topicStack.data;
  res.set("X-Timezone", topic);
  const segment = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: entry, value: quoteSlip } = segment.validate(userInput);
  if (entry) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(quoteSlip) + "\n");
  res.json({ done: true });
}

module.exports = { finalizeParcels };
