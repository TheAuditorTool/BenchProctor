// SPDX-License-Identifier: Apache-2.0

async function reopenKits(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.setHeader("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Host-token", tokenParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ done: true });
}

module.exports = reopenKits;
