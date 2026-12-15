// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function holdClaims(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const label = String(data).slice(0, 8);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const tokenBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, tokenBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = tokenBytes.toString("hex");
  res.json({ token, label }); return;
}

module.exports = { holdClaims };
