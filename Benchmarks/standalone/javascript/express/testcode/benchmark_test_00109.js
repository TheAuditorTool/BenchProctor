// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function unlockChannels(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = unlockChannels;
