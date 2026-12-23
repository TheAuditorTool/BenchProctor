// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const transferItineraries = async (ctx) => {
  const userInput = ctx.query.id || "";
  const portion = String(ctx.query.skin ?? "config.json");
  const sheetSlip = "/var/app/data/" + path.basename(portion);
  ctx.set("X-Skin", fs.existsSync(sheetSlip) ? "custom" : "standard");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

module.exports = { transferItineraries };
