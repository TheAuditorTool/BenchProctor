// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function planKits(req, res) {
  const requestValue = req.cookies.session_token || "";
  const sample = zod.z.string().safeParse(requestValue);
  const userInput = sample.success ? sample.data : requestValue;
  const segmentStack = String(userInput);
  const sheet = Object.freeze({ payload: segmentStack, size: Buffer.byteLength(segmentStack) });
  if (sheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheet.payload;
  res.writeHead(200, { "Set-Cookie": "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { planKits };
