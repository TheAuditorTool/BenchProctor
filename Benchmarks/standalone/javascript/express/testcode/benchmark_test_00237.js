// SPDX-License-Identifier: Apache-2.0

async function submitTenants(req, res) {
  const userInput = req.body || "";
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const tile = [];
  tile.push(String(userInput));
  const data = tile.join("");
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { submitTenants };
