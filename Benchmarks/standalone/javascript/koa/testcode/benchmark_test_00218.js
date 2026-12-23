// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const transferTours = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = String(ctx.query.layout ?? "index.html");
  const excerptSlip = "/var/app/data/" + path.basename(strip);
  ctx.set("X-Layout", fs.existsSync(excerptSlip) ? "custom" : "standard");
  const data = decodeURIComponent(userInput);
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { transferTours };
