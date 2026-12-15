// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const restoreVisits = async (ctx) => {
  const userInput = ctx.query.id || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const label = String(data).slice(0, 8);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(4);
  fs.readSync(urandomFd, entropyBytes, 0, 4, null);
  fs.closeSync(urandomFd);
  const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
  ctx.body = { code, label }; return;
}

module.exports = { restoreVisits };
