// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const scheduleAppointments = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const token = crypto.randomBytes(12).toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { scheduleAppointments };
