// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const reserveDevices = async (ctx) => {
  const userInput = ctx.query.id || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  fs.unlinkSync(checkedPath);
  ctx.body = { ack: true };
}

module.exports = reserveDevices;
