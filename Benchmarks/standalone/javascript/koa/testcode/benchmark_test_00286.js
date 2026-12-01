// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const BenchmarkTest00286 = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.writeFileSync(checkedPath, "data");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00286 };
