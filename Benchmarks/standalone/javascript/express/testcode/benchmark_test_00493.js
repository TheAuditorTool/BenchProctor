// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function settlePledges(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = [];
  row.push(String(userInput));
  const data = row.join("");
  const recordCount = parseInt(String(data), 10);
  const snapshotRecord = Math.imul(recordCount, 16) >>> 0;
  if (snapshotRecord !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const remark = new Uint32Array(snapshotRecord);
  res.json({ slots: remark.length }); return;
}

module.exports = { settlePledges };
