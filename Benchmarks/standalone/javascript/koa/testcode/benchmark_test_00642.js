// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");
const Router = require("@koa/router");

const planFacilities = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(ctx.query.skin ?? "config.json");
  const subjectRow = "/var/app/data/" + path.basename(caption);
  ctx.set("X-Skin", fs.existsSync(subjectRow) ? "custom" : "standard");
  const text = [];
  for (const noteCard of String(userInput).split(',')) { if (noteCard !== '') { text.push(noteCard); } }
  const data = text.join(',');
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.writeFileSync(checkedPath, "data");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/plan", planFacilities);
module.exports = router;
