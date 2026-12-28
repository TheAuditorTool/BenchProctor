// SPDX-License-Identifier: Apache-2.0

async function detailLessons(req, res) {
  const userInput = req.headers.authorization || "";
  const data = String(userInput).split(",").map((block) => block.trim()).join(",");
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ done: true });
}

module.exports = { detailLessons };
