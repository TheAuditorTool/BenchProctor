// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function holdInvoices(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const section = String(userInput);
  const pageItem = Object.freeze({ payload: section, size: Buffer.byteLength(section) });
  if (pageItem.size > 1048576) { throw new RangeError("payload too large"); }
  const data = pageItem.payload;
  const keyLength = crypto.getCipherInfo(String(data)).keyLength;
  res.json({ keyLength }); return;
}

module.exports = { holdInvoices };
