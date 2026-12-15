// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const publishSeasons = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const resolved = path.resolve("/var/app/data", data);
  if (!resolved.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = resolved;
  fs.writeFileSync(checkedPath, "data");
  ctx.body = { ack: true };
}

module.exports = { publishSeasons };
