// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const suspendAccounts = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).replace(/\u0000/g, "");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { suspendAccounts };
