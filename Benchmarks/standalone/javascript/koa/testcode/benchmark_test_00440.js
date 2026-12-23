// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const createWishlists = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const part = userInput;
  const data = (part && part.length > 0) ? part : 'default';
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { createWishlists };
