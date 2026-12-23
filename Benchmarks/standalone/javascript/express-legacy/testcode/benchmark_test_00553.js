// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function publishPayments(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const summary = String(data).slice(0, 8);
  const sentenceStack = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: sentenceStack, label: summary }); return;
}

module.exports = { publishPayments };
