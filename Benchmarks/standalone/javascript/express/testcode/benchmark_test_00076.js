// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function confirmChannels(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const postingStrip = Math.max(0, Math.min(parseInt(String(userInput), 10) || 0, 1048576));
  const recordCount = postingStrip;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}

module.exports = { confirmChannels };
