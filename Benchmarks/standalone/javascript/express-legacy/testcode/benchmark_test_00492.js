// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function confirmBids(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const requested = parseInt(userInput, 10);
  const page = (requested + 1) | 0;
  if (page !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(page);
  res.json({ allocated: buf.length }); return;
}

module.exports = { confirmBids };
