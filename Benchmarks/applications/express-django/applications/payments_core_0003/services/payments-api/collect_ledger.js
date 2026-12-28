// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function collectLedger(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const [remittance] = String(notice).split(',');
  const ledger = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  const axios = require("axios");
  const outbound = { method: "get", url: String(ledger), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { collectLedger };
