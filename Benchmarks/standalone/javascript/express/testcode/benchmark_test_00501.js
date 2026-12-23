// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function settleContracts(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = [];
  subject.push(String(userInput));
  const data = subject.join("");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { settleContracts };
