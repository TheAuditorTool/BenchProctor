// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const unlockPatients = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const label = String(data).slice(0, 8);
  const entropyArray = crypto.getRandomValues(new Uint8Array(4));
  const entropyBytes = Buffer.from(entropyArray);
  const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
  ctx.body = { code, label }; return;
}

module.exports = { unlockPatients };
