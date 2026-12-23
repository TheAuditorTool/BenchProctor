// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function prioritizeParcels(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = userInput;
  const data = (heading && heading.length > 0) ? heading : 'default';
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { prioritizeParcels };
