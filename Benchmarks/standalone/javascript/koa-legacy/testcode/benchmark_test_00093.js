// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const planBadges = async (ctx) => {
  const userInput = ctx.request.body || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = planBadges;
