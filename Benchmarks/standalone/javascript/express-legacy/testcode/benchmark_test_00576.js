// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function priceLots(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = String(req.query.ratio ?? "0.5");
  const textPiece = parseFloat(String(sample));
  res.set("X-Ratio", String(textPiece));
  const data = nodeUtil.format("%s", userInput);
  const element = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(element)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { priceLots };
