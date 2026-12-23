// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function reconcileTours(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const quote = zod.z.string().safeParse(requestValue);
  const userInput = quote.success ? quote.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { reconcileTours };
