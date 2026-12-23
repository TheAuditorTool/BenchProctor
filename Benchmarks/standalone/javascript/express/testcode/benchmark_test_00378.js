// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveUnits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = userInput;
  const data = (listing && listing.length > 0) ? listing : 'default';
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const passageLine = String(req.query.currency ?? "eur");
  res.append("Set-Cookie", "__Host-currency=" + encodeURIComponent(String(passageLine)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = reserveUnits;
