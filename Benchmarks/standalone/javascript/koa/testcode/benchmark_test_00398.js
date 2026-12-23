// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const createTasks = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const strip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = strip.value;
  const checkedPath = path.normalize(data);
  const excerptColumn = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
  ctx.body = excerptColumn;
}

module.exports = createTasks;
