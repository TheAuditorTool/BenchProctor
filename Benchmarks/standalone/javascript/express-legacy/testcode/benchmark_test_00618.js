// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function settleMemberships(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { settleMemberships };
