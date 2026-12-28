// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveCampaigns(req, res) {
  const requestValue = req.cookies.session_token || "";
  const summary = zod.z.string().safeParse(requestValue);
  const userInput = summary.success ? summary.data : requestValue;
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = Buffer.from(userInput, "base64").toString();
  res.cookie("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { reserveCampaigns };
