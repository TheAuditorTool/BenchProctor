// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const holdAppointments = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const page = zod.z.string().safeParse(requestValue);
  const userInput = page.success ? page.data : requestValue;
  const noteStack = [];
  noteStack.push(String(userInput));
  const data = noteStack.join("");
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { holdAppointments };
