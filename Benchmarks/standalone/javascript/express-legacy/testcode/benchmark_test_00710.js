// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function restoreEstimates(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = userInput;
  const data = (portion && portion.length > 0) ? portion : 'default';
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

module.exports = { restoreEstimates };
