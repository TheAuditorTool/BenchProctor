// SPDX-License-Identifier: Apache-2.0

async function tallyPurchases(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.setHeader("Set-Cookie", "__Secure-sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Host-token", tokenParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ done: true });
}

module.exports = { tallyPurchases };
