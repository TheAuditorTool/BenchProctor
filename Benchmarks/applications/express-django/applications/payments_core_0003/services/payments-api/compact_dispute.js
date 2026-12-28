// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function compactDispute(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: notice, get value() { return String(this.raw).normalize("NFC"); } };
  const remittance = payload.value;
  const axios = require("axios");
  await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { compactDispute };
