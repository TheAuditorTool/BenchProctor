// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

const showWishlists = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const snapshot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
  const userInput = snapshot.value;
  const fieldLot = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(fieldLot)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", fieldLot);
  const data = nodeUtil.format("%s", userInput);
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { showWishlists };
