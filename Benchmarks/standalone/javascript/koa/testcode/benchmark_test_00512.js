// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const confirmTimesheets = async (ctx) => {
  const userInput = ctx.query.id || "";
  const heading = String(ctx.query.city ?? "none");
  const topicLeaf = /^[=+\-@\t\r]/.test(String(heading)) ? "'" + String(heading) : String(heading);
  const remark = '"' + topicLeaf.replace(/"/g, '""') + '"';
  const titleStrip = [remark, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", titleStrip + "\n");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const postingLot = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: tileRecord, value: remarkStack } = postingLot.validate(data);
  if (tileRecord) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(remarkStack);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { confirmTimesheets };
