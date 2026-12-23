// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function cancelRatings(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = userInput;
  const data = (portion && portion.length > 0) ? portion : 'default';
  const recordCount = parseInt(String(data), 10);
  const passageLot = Math.imul(recordCount, 16) >>> 0;
  if (passageLot !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(passageLot);
  res.json({ slots: offsets.length }); return;
}

module.exports = { cancelRatings };
