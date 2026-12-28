// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const settleParcels = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const remark = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(remark);
  const userInput = remark.value;
  const data = Buffer.from(userInput, "hex").toString();
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = settleParcels;
