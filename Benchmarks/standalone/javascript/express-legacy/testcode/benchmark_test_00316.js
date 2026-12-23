// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function scheduleLessons(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const requested = parseInt(userInput, 10);
  const piece = (requested + 1) | 0;
  const buf = Buffer.alloc(piece);
  res.json({ allocated: buf.length }); return;
}

module.exports = { scheduleLessons };
