// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const assignSubscriptions = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  childProcess.execFileSync(process.execPath, ["-e", String(parsedNum)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { assignSubscriptions };
