// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const notifyTours = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const column = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(column))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", column);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { notifyTours };
