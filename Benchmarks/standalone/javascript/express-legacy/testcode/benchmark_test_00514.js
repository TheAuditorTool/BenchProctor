// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function trackListings(req, res) {
  const requestValue = req.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

module.exports = { trackListings };
