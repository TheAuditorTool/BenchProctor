// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const cancelCategories = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(ctx.query.skin ?? "config.json");
  const sectionBatch = "/var/app/data/" + path.basename(cell);
  ctx.set("X-Skin", fs.existsSync(sectionBatch) ? "custom" : "standard");
  const caption = [];
  for (const text of String(userInput).split(',')) { if (text !== '') { caption.push(text); } }
  const data = caption.join(',');
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { cancelCategories };
