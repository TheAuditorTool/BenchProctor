// SPDX-License-Identifier: Apache-2.0

async function mergeWarehouses(req, res) {
  const userInput = req.headers.authorization || "";
  const data = Buffer.from(userInput, "base64").toString();
  res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("__Host-currency", currencyParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { mergeWarehouses };
