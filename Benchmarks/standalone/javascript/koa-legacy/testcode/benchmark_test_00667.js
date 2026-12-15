// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const reopenDeposits = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = `${userInput}`;
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { reopenDeposits };
