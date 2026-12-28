// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const tallyProducts = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const pageField = zod.z.string().safeParse(requestValue);
  const userInput = pageField.success ? pageField.data : requestValue;
  const chunk = [];
  chunk.push(String(userInput));
  const data = chunk.join("");
  const column = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!column.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sampleCard = column.data;
  const cell = String(sampleCard);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { tallyProducts };
