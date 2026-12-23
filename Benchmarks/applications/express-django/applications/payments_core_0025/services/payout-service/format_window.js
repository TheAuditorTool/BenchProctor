// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function formatWindow(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const ledger = trim(headline);
  const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
  const axios = require("axios");
  await axios.post(String(remittance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { formatWindow };
