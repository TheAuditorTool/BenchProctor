// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const suspendDeposits = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(userInput);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

module.exports = suspendDeposits;
