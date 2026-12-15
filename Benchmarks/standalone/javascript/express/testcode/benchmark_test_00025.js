// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function scheduleRentals(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const recordCount = parseInt(String(data), 10);
  const slotCount = Math.imul(recordCount, 16) >>> 0;
  if (slotCount !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(slotCount);
  res.json({ slots: offsets.length }); return;
}

module.exports = { scheduleRentals };
