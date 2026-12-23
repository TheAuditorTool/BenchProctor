// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const assignMemberships = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = `${userInput}`;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = assignMemberships;
