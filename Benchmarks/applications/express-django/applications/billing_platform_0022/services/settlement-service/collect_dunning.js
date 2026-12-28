// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function collectDunning(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(memo);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const remittance = formData.payload;
  const arrears = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  const axios = require("axios");
  const outbound = { method: "get", url: String(arrears), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { collectDunning };
