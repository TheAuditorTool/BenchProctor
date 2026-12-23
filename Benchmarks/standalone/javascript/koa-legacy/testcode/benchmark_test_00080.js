// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const reassignReservations = async (ctx) => {
  const userInput = ctx.query.id || "";
  const detail = String(ctx.query.skin ?? "config.json");
  const quoteLine = "/var/app/data/" + path.basename(detail);
  ctx.set("X-Skin", fs.existsSync(quoteLine) ? "custom" : "standard");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = "/var/app/data/" + path.basename(data);
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  ctx.body = fileContent;
}

module.exports = { reassignReservations };
