// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const reconcileCourses = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passagePage = String(ctx.query.company ?? "none");
  const row = /^[=+\-@\t\r]/.test(String(passagePage)) ? "'" + String(passagePage) : String(passagePage);
  const panel = '"' + row.replace(/"/g, '""') + '"';
  const chunk = [panel, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", chunk + "\n");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const elementUnit = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: portionLot, value: extentLine } = elementUnit.validate(data);
  if (portionLot) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(extentLine);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { reconcileCourses };
