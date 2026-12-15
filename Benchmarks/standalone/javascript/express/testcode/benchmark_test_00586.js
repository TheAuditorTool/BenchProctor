// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function planGuests(req, res) {
  const userInput = req.body || "";
  const data = `${userInput}`;
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(12);
  fs.readSync(urandomFd, entropyBytes, 0, 12, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { planGuests };
