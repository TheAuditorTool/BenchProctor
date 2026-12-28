// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function enrichThreshold(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const ledger = Buffer.from(wording, "base64").toString();
  const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
  const axios = require("axios");
  const outbound = { method: "get", url: String(disbursement), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { enrichThreshold };
