// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function normalizeRecord(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const backorder = new TextDecoder("utf-8").decode(Buffer.from(snippet, "utf-8"));
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const restock = destinations.get(String(backorder));
  if (restock === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(restock), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { normalizeRecord };
