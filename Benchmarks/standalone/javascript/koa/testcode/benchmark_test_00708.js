// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const reviewInstallments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(ctx.query.template ?? "readme.md");
  const noticeLot = new Set(["config.json", "index.html", "readme.md"]);
  if (!noticeLot.has(caption)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const cell = "/var/app/data/" + caption;
  ctx.set("X-Template", fs.existsSync(cell) ? "custom" : "standard");
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const panel = new Set(["config.json", "index.html", "readme.md"]);
  if (!panel.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  const field = fs.readFileSync(checkedPath, "utf8");
  ctx.body = field;
}

module.exports = { reviewInstallments };
