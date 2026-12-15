// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function submitAgreements(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { submitAgreements };
