// SPDX-License-Identifier: Apache-2.0

async function prioritizeFulfillments(req, res) {
  const userInput = req.body || "";
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const snapshot = [];
  snapshot.push(String(userInput));
  const data = snapshot.join("");
  res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { prioritizeFulfillments };
