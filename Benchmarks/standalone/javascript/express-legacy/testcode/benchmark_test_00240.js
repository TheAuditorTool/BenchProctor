// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function reconcileDeliveries(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  http.get(data);
  res.json({ done: true });
}

module.exports = { reconcileDeliveries };
