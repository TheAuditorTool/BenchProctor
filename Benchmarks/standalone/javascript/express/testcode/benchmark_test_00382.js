// SPDX-License-Identifier: Apache-2.0

async function tallyCarriers(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const remark = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(remark);
  const userInput = remark.value;
  const entryBlock = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = entryBlock;
  const requested = parseInt(data, 10);
  const cell = (requested + 1) | 0;
  const buf = Buffer.alloc(cell);
  res.json({ allocated: buf.length }); return;
}

module.exports = { tallyCarriers };
