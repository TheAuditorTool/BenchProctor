// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const closeCustomers = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(clause))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", clause);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
  ctx.body = { status: "ok" };
}

module.exports = { closeCustomers };
