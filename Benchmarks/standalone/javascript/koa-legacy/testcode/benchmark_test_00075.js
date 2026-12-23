// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

const reassignOrders = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const snapshot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
  const userInput = snapshot.value;
  const remarkSheet = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(remarkSheet)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", remarkSheet);
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { reassignOrders };
