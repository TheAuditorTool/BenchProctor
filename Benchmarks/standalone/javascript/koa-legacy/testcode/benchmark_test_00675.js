// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const prioritizeSubscriptions = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { prioritizeSubscriptions };
