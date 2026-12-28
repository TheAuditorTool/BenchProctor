// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const reopenReservations = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const listing = String(userInput).split(',').filter((sampleBlock) => sampleBlock.length > 0);
  const data = listing.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

module.exports = { reopenReservations };
