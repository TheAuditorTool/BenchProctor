// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function estimatePackages(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quantity = parseInt(String(userInput), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { estimatePackages };
