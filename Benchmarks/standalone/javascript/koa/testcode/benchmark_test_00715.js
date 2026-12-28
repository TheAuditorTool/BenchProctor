// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const estimateTrainings = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  ctx.body = { ack: true };
}

module.exports = { estimateTrainings };
