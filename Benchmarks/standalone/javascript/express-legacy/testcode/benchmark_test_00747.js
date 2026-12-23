// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function duplicateDispatches(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sampleStrip = [];
  sampleStrip.push(String(userInput));
  const data = sampleStrip.join("");
  const heading = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(heading)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { duplicateDispatches };
