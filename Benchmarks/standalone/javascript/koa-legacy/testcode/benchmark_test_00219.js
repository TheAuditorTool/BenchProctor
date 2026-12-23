// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const pinFacilities = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = `${userInput}`;
  const detail = path.resolve("/var/app/data", data);
  if (!detail.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.renameSync("/var/app/uploads/incoming.part", detail);
  ctx.body = { ack: true };
}

module.exports = { pinFacilities };
