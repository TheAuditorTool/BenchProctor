// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function finalizeCategories(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

module.exports = { finalizeCategories };
