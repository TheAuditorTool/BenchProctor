// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const estimateFulfillments = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(ctx.query.skin ?? "config.json");
  const phraseExtent = path.resolve("/var/app/data", cell);
  if (!phraseExtent.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Skin", fs.existsSync(phraseExtent) ? "custom" : "standard");
  function composeLine(text) { return String(text).normalize("NFC"); }
  const data = composeLine(userInput);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { estimateFulfillments };
