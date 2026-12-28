// SPDX-License-Identifier: Apache-2.0

async function notifyListings(req, res) {
  const userInput = req.headers.authorization || "";
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "__Secure-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ done: true });
}

module.exports = notifyListings;
