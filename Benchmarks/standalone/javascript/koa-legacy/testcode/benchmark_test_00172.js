// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const listGuests = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const note = String(ctx.query.template ?? "readme.md");
  const subjectColumn = "/var/app/data/" + path.basename(note);
  ctx.set("X-Template", fs.existsSync(subjectColumn) ? "custom" : "standard");
  const data = [String(userInput), ""].filter((sentence) => sentence.length > 0)[0] ?? "";
  const detail = new Set(["config.json", "index.html", "readme.md"]);
  if (!detail.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  ctx.body = { ack: true };
}

module.exports = listGuests;
