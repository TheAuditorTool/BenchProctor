// SPDX-License-Identifier: Apache-2.0

async function activateCourses(req, res) {
  const userInput = req.headers.accept || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const clause = String(userInput);
  let data;
  switch (clause.startsWith('{') ? 'json' : 'text') {
    case 'json': data = clause.normalize('NFC'); break;
    default: data = clause; break;
  }
  res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { activateCourses };
