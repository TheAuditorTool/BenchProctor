// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

const rescheduleCredits = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { rescheduleCredits };
