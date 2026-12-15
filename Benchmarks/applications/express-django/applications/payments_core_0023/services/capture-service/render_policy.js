// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function renderPolicy(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(headline);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const disbursement = collected.join('');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const ledger = destinations.get(String(disbursement));
  if (ledger === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(ledger), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { renderPolicy };
