// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const showRegistrations = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  net.connect(80, new URL(String(processed)).hostname);
  ctx.body = { ack: true };
}

module.exports = { showRegistrations };
