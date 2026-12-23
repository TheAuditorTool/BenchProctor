// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function pruneCarrier(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  const tokens = String(footnote).split(',').filter((t) => t.length > 0);
  const consignment = tokens.join(' ');
  childProcess.execFile("echo", [String(consignment)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { pruneCarrier };
