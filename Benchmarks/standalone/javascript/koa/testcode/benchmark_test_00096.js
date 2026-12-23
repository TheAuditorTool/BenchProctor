// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const holdPackages = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  fs.copyFileSync("/var/app/data/" + userInput, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { holdPackages };
