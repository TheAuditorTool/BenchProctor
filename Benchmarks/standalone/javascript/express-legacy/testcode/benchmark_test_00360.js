// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resumePickups(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  let item = (Date.now() % 2147483646) + 1;
  const settleEntry = () => { item = (item * 48271) % 2147483647; return item; };
  const token = settleEntry().toString(36) + settleEntry().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { resumePickups };
