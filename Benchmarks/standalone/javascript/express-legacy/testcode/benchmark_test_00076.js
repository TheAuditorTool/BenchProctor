// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function batchInstallments(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const digest = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint: digest }); return;
}

module.exports = { batchInstallments };
