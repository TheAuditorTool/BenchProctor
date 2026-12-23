// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const rankEvents = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const layoutParam = String(ctx.query.layout ?? "index.html");
  const sentence = new Set(["config.json", "index.html", "readme.md"]);
  if (!sentence.has(layoutParam)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const textBlock = "/var/app/data/" + layoutParam;
  ctx.set("X-Layout", fs.existsSync(textBlock) ? "custom" : "standard");
  const data = String(userInput).replace(/\u0000/g, "");
  const part = new Set(["config.json", "index.html", "readme.md"]);
  if (!part.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  fs.unlinkSync(checkedPath);
  ctx.body = { ack: true };
}

module.exports = { rankEvents };
