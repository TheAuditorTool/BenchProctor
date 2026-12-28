// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const submitBadges = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = path.normalize(data);
  const chunkUnit = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
  ctx.body = chunkUnit;
}

module.exports = { submitBadges };
