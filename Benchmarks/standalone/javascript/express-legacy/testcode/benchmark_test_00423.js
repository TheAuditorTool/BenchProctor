// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function splitAssets(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { text.push(token); } }
  const data = text.join(',');
  const extentPart = crypto.getRandomValues(new Uint8Array(16));
  const sheet = Buffer.from(extentPart);
  const token = sheet.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { splitAssets };
