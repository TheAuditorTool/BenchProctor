// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveSegments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  res.setHeader("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("__Secure-session", sessionParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ done: true });
}

module.exports = { reserveSegments };
