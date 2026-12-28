// SPDX-License-Identifier: Apache-2.0

async function settleEnrollments(req, res) {
  const userInput = req.headers.accept || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const summary = String(userInput);
  let data;
  switch (summary.startsWith('{') ? 'json' : 'text') {
    case 'json': data = summary.normalize('NFC'); break;
    default: data = summary; break;
  }
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { settleEnrollments };
