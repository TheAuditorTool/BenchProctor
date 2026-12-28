// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeCoupons(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = clause;
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = summarizeCoupons;
