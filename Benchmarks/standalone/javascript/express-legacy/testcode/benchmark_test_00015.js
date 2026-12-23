// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function splitQuotes(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(req.query.account ?? "none");
  const quoteRecord = String(heading).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("account " + quoteRecord);
  const reshapeTile = (slot) => String(slot).trim();
  const data = reshapeTile(userInput);
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { splitQuotes };
