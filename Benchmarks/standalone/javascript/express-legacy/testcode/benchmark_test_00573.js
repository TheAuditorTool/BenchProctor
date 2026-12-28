// SPDX-License-Identifier: Apache-2.0

async function publishFleets(req, res) {
  const userInput = req.headers.accept || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("__Host-session", sessionParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  const slot = String(userInput);
  const topicStrip = Object.freeze({ payload: slot, size: Buffer.byteLength(slot) });
  if (topicStrip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = topicStrip.payload;
  res.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { publishFleets };
