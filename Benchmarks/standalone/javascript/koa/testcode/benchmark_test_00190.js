// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const summarizeVisits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const cellCard = String(ctx.query.template ?? "readme.md");
  const card = new Set(["config.json", "index.html", "readme.md"]);
  if (!card.has(cellCard)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const caption = "/var/app/data/" + cellCard;
  ctx.set("X-Template", fs.existsSync(caption) ? "custom" : "standard");
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const text = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = text;
}

module.exports = { summarizeVisits };
