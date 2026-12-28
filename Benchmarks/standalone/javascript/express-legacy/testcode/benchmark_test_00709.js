// SPDX-License-Identifier: Apache-2.0

async function reviewGuests(req, res) {
  const userInput = req.headers.authorization || "";
  const data = String(userInput).split(",").map((summary) => summary.trim()).join(",");
  res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ done: true });
}

module.exports = { reviewGuests };
