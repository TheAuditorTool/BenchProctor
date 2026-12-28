// SPDX-License-Identifier: Apache-2.0

async function transferCourses(req, res) {
  const userInput = req.headers.authorization || "";
  const summary = String(userInput);
  const panelStack = Object.freeze({ payload: summary, size: Buffer.byteLength(summary) });
  if (panelStack.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelStack.payload;
  res.writeHead(200, { "Set-Cookie": "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { transferCourses };
