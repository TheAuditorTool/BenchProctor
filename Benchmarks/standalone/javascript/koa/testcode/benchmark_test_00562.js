// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const confirmWarehouses = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const field = path.resolve("/var/app/data", data);
  if (!field.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.writeFileSync(field, "data");
  ctx.body = { ack: true };
}

module.exports = { confirmWarehouses };
