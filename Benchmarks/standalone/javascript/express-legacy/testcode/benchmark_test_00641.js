// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function closeRosters(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, entropyBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = closeRosters;
