// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const holdBalances = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const note = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(note))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", note);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
  ctx.body = { status: "ok" };
}

module.exports = { holdBalances };
