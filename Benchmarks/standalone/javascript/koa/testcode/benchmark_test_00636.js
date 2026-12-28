// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const prioritizeCarriers = async (ctx) => {
  const userInput = ctx.query.id || "";
  const topic = String(ctx.query.city ?? "none");
  const remarkPart = /^[=+\-@\t\r]/.test(String(topic)) ? "'" + String(topic) : String(topic);
  const card = '"' + remarkPart.replace(/"/g, '""') + '"';
  const block = [card, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", block + "\n");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = prioritizeCarriers;
