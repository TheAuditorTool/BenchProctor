// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

const approveWarehouses = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = element.value;
  const entryRecord = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const listing = entryRecord.get(String(data));
  if (listing === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(listing)).hostname, () => probe.close());
  ctx.body = { ack: true };
}

module.exports = { approveWarehouses };
