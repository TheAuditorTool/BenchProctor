// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const reopenDevices = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const checkedPath = "/var/app/data/" + path.basename(data);
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  ctx.body = fileContent;
}

module.exports = { reopenDevices };
