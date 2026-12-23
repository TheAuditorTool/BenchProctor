// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function confirmClaims(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  crypto.createHash("blake2b512").update(userInput).digest("hex");
  res.json({ done: true });
}

module.exports = { confirmClaims };
