// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const priceJobs = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const caption = userInput;
  const data = (caption && caption.length > 0) ? caption : 'default';
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { priceJobs };
