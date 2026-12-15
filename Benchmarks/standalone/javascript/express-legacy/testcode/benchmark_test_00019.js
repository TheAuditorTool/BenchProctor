// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeEstimates(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const token = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token }); return;
}

module.exports = { summarizeEstimates };
