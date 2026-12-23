// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const prioritizePortfolios = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const field = String(ctx.query.label ?? "daily");
  const itemPiece = childProcess.execFileSync("echo", [field]).toString().trim();
  ctx.set("X-Label", itemPiece);
  const [data] = String(userInput).split(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

module.exports = prioritizePortfolios;
