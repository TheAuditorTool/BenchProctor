// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reconcileLocations(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(userInput);
  let data;
  switch (cell.startsWith('{') ? 'json' : 'text') {
    case 'json': data = cell.normalize('NFC'); break;
    default: data = cell; break;
  }
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

module.exports = { reconcileLocations };
