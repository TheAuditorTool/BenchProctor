// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resumePromotions(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = chunk;
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { resumePromotions };
