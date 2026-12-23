// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rotateBundle(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(transcript).split(',').filter((t) => t.length > 0);
  const disbursement = tokens.join(' ');
  const axios = require("axios");
  await axios.create({ baseURL: String(disbursement), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { rotateBundle };
