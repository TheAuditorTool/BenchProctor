// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reviewCoupons(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = new Map([["value", String(userInput)]]);
  const data = summary.get("value") ?? "";
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { reviewCoupons };
