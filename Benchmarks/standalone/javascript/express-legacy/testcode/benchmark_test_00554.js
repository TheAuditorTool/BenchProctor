// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function assignChannels(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const paragraph = zod.z.string().safeParse(requestValue);
  const userInput = paragraph.success ? paragraph.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const paragraphItem = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
  if (!paragraphItem) { res.status(403).json({ error: "forbidden" }); return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { assignChannels };
