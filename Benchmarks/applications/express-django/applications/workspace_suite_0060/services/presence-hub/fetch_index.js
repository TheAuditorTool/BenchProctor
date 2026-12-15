// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function fetchIndex(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(remark);
  const headline = _carrier.value;
  const axios = require("axios");
  await axios.head(String(headline), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { fetchIndex };
