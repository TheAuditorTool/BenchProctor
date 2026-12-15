// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function summarizeDeliveries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _coerced = parseFloat(String(userInput));
  const parsedNum = _coerced;
  vm.compileFunction(String(parsedNum))();
  res.json({ done: true });
}

module.exports = { summarizeDeliveries };
