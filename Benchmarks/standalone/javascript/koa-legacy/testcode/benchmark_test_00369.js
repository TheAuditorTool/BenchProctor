// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const extendTickets = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const listingSlip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(listingSlip);
  const userInput = listingSlip.value;
  const passageBlock = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(passageBlock))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", passageBlock);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { extendTickets };
