// SPDX-License-Identifier: Apache-2.0

async function holdKits(req, res) {
  const userInput = req.headers.accept || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const quote = String(userInput).split(',').filter((sheetRecord) => sheetRecord.length > 0);
  const data = quote.join(' ');
  res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { holdKits };
