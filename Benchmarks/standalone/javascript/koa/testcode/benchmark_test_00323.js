// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const summarizeBranches = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = path.normalize(data);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  ctx.body = { ack: true };
}

module.exports = { summarizeBranches };
