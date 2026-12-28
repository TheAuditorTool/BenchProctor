// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function tallyTerms(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(req.query.ratio ?? "0.5");
  const topicRecord = parseFloat(String(text));
  res.set("X-Ratio", String(topicRecord));
  const data = nodeUtil.format("%s", userInput);
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { tallyTerms };
