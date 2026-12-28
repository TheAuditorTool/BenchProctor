// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const updateCourses = async (ctx) => {
  const userInput = ctx.query.id || "";
  const outline = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = outline;
  const sentenceBlock = path.resolve("/var/app/data", data);
  if (!sentenceBlock.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const fileContent = fs.readFileSync(sentenceBlock, "utf8");
  ctx.body = fileContent;
}

module.exports = { updateCourses };
