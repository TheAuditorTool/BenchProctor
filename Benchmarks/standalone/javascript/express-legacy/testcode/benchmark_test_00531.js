// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function finalizeLoans(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = Buffer.from(userInput, "base64").toString();
  const quote = fs.openSync("/dev/urandom", "r");
  const itemField = Buffer.alloc(12);
  fs.readSync(quote, itemField, 0, 12, null);
  fs.closeSync(quote);
  const token = itemField.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { finalizeLoans };
