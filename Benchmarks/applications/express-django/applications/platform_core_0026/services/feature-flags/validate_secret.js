// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function validateSecret(req, res) {
  const requestValue = req.body.field || "";
  const note = joi.string().validate(requestValue).value;
  const received = { value: String(note), receivedAt: Date.now() };
  const { value: persona } = received;
  fs.writeFileSync("/var/uploads/" + persona, "data");
  res.json({ done: true });
}

module.exports = { validateSecret };
