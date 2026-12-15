// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const unlockTeams = async (ctx) => {
  const userInput = ctx.params.id || "";
  const recordId = Number.parseInt(String(userInput), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { unlockTeams };
