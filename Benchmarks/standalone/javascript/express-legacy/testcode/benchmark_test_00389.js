// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reopenCustomers(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { res.status(400).json({error:"invalid redirect"}); return; }
  const processed = target;
  res.writeHead(302, { Location: String(processed) }).end(); return;
}

module.exports = { reopenCustomers };
