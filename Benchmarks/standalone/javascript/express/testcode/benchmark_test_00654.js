// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reviewPrescriptions(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = column;
  res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = reviewPrescriptions;
