// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const assignParcels = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, entropyBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = Array.from(entropyBytes, (b) => alphabet[b % alphabet.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { assignParcels };
