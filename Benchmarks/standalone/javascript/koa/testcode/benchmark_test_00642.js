// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const reopenTenants = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const remark = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = remark.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const textPart = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = textPart;
}

module.exports = { reopenTenants };
