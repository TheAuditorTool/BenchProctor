// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function rescheduleForecasts(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const note = JSON.parse(data);
  nodeSerialize.serialize(note);
  res.json({ done: true });
}

module.exports = { rescheduleForecasts };
