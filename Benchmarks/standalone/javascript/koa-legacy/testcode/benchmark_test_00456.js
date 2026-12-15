// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const duplicatePrices = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  ctx.body = fs.createReadStream(checkedPath);
}

module.exports = { duplicatePrices };
