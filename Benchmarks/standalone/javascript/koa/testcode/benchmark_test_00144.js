// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const mergeClinics = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(processed) + "\n");
  ctx.body = { ack: true };
}

module.exports = mergeClinics;
