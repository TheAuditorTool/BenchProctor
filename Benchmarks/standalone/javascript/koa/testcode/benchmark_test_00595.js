// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const notifyLocations = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const checkedPath = path.normalize(data);
  fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { notifyLocations };
