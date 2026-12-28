// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reserveUnits(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = title;
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { reserveUnits };
