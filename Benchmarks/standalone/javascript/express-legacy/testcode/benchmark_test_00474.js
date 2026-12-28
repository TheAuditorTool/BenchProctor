// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showBookings(req, res) {
  const requestValue = req.cookies.session_token || "";
  const part = zod.z.string().safeParse(requestValue);
  const userInput = part.success ? part.data : requestValue;
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = Buffer.from(userInput, "base64").toString();
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = showBookings;
