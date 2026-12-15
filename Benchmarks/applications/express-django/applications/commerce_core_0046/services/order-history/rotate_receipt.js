// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rotateReceipt(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const voucher = trim(transcript);
  const axios = require("axios");
  const outbound = { method: "get", url: String(voucher), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { rotateReceipt };
