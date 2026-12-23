// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const createDevices = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.compact ?? "false");
  const partSlip = ["true", "1", "yes", "on"].includes(String(chunk).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", partSlip);
  const page = [];
  for (const remark of String(userInput).split(',')) { if (remark !== '') { page.push(remark); } }
  const data = page.join(',');
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { createDevices };
