// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function archiveVendors(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  http.get(data);
  res.json({ done: true });
}

module.exports = archiveVendors;
