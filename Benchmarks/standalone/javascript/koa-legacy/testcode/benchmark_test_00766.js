// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const closeReturns = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(processed)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = closeReturns;
