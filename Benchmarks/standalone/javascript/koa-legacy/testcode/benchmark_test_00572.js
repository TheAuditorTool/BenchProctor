// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const updateTickets = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const topic = [];
  for (const slotCard of String(userInput).split(',')) { if (slotCard !== '') { topic.push(slotCard); } }
  const data = topic.join(',');
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

module.exports = updateTickets;
