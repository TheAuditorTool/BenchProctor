// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function scheduleDrivers(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { scheduleDrivers };
