// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listSurveys(req, res) {
  const requestValue = req.cookies.session_token || "";
  const summary = zod.z.string().safeParse(requestValue);
  const userInput = summary.success ? summary.data : requestValue;
  const memoPanel = String(userInput);
  const item = Object.freeze({ payload: memoPanel, size: Buffer.byteLength(memoPanel) });
  if (item.size > 1048576) { throw new RangeError("payload too large"); }
  const data = item.payload;
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = listSurveys;
