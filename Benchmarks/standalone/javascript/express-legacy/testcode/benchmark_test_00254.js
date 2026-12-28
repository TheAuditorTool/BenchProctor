// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function splitCoupons(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = String(req.query.timezone ?? "UTC");
  const outlineField = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(part);
  if (!outlineField.success) { res.status(400).json({error:"invalid"}); return; }
  const notice = outlineField.data;
  res.set("X-Timezone", notice);
  const summaryGroup = String(userInput);
  const sheetBlock = Object.freeze({ payload: summaryGroup, size: Buffer.byteLength(summaryGroup) });
  if (sheetBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetBlock.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { splitCoupons };
