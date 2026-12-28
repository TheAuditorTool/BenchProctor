// SPDX-License-Identifier: Apache-2.0

async function batchPledges(req, res) {
  const userInput = req.headers.accept || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("__Host-session", sessionParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  const block = String(userInput);
  const panelColumn = Object.freeze({ payload: block, size: Buffer.byteLength(block) });
  if (panelColumn.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelColumn.payload;
  res.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { batchPledges };
