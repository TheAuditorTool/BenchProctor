// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeBundle(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const disbursement = new TextDecoder("utf-8").decode(Buffer.from(headline, "utf-8"));
  const axios = require("axios");
  await axios.head(String(disbursement), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { summarizeBundle };
