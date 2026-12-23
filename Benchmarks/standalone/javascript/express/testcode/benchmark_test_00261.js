// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function summarizeArticles(req, res) {
  const userInput = req.body?.multipart_field || "";
  const snapshot = String(req.query.timezone ?? "UTC");
  const portionRecord = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(snapshot);
  if (!portionRecord.success) { res.status(400).json({error:"invalid"}); return; }
  const phrase = portionRecord.data;
  res.set("X-Timezone", phrase);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(userInput) + "\n");
  res.json({ done: true });
}

module.exports = { summarizeArticles };
