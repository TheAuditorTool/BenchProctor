// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const extendPositions = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const headingRecord = String(ctx.query.template ?? "readme.md");
  const posting = "/var/app/data/" + path.basename(headingRecord);
  ctx.set("X-Template", fs.existsSync(posting) ? "custom" : "standard");
  const data = [String(userInput), ""].filter((note) => note.length > 0)[0] ?? "";
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { extendPositions };
