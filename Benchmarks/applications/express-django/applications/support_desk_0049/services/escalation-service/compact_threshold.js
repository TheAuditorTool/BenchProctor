// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function compactThreshold(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const inquiry = parts.join(',');
  const axios = require("axios");
  await axios.post(String(inquiry), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { compactThreshold };
