// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function priceBudgets(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const memo = zod.z.string().safeParse(requestValue);
  const userInput = memo.success ? memo.data : requestValue;
  const listingPart = String(userInput).split(',').filter((snapshot) => snapshot.length > 0);
  const data = listingPart.join(' ');
  const lodash = require("lodash");
  const listing = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...listing]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { priceBudgets };
