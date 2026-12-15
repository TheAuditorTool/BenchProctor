// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const splitFulfillments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { splitFulfillments };
