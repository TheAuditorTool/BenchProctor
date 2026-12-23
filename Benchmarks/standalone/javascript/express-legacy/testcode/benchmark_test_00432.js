// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function suspendTours(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const phrase = String(data).slice(0, 8);
  const phraseStack = fs.openSync("/dev/urandom", "r");
  const quote = Buffer.alloc(4);
  fs.readSync(phraseStack, quote, 0, 4, null);
  fs.closeSync(phraseStack);
  const subject = 100000 + (quote.readUInt32BE(0) % 900000);
  res.json({ code: subject, label: phrase }); return;
}

module.exports = suspendTours;
