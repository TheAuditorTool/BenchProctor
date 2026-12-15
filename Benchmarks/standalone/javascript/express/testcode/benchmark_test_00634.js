// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");

async function trackGuests(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { trackGuests };
