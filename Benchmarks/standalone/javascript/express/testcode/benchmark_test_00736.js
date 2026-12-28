// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listChannels(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const requested = parseInt(data, 10);
  const cell = (requested + 1) | 0;
  const buf = Buffer.alloc(cell);
  res.json({ allocated: buf.length }); return;
}

module.exports = { listChannels };
