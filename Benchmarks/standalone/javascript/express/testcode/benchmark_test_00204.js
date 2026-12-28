// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resumeSuppliers(req, res) {
  const requestValue = req.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(userInput);
  const outlineLot = [];
  let cell = 0;
  while (cell < portion.length) { outlineLot.push(portion.slice(cell, cell + 4096)); cell += 4096; }
  const data = outlineLot.join('');
  const noteRecord = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const requested = noteRecord;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { res.status(400).json({ error: "out of range" }); return; }
  const buf = Buffer.alloc(requested + 1);
  res.json({ allocated: buf.length }); return;
}

module.exports = { resumeSuppliers };
