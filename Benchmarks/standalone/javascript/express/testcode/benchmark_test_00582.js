// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rateDevices(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = [];
  chunk.push(String(userInput));
  const data = chunk.join("");
  let memoStrip = (Date.now() % 2147483646) + 1;
  const arrangeBatch = () => { memoStrip = (memoStrip * 48271) % 2147483647; return memoStrip; };
  const token = arrangeBatch().toString(36) + arrangeBatch().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { rateDevices };
