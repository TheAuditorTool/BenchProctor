// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function trackCredits(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { trackCredits };
