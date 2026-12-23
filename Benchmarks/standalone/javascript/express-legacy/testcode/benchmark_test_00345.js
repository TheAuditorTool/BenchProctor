// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function suspendSeasons(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = Buffer.from(userInput, "hex").toString();
  const requested = parseInt(data, 10);
  const summary = (requested + 1) | 0;
  const buf = Buffer.alloc(summary);
  res.json({ allocated: buf.length }); return;
}

module.exports = suspendSeasons;
