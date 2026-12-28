// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendCoupons(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = new Map([["value", String(userInput)]]);
  const data = column.get("value") ?? "";
  res.writeHead(200, { "Set-Cookie": "__Secure-sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { extendCoupons };
