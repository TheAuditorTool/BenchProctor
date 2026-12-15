// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const resumePlans = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.unlinkSync(checkedPath);
  ctx.body = { ack: true };
}

module.exports = { resumePlans };
