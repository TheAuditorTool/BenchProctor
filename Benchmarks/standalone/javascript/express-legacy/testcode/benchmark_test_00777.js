// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reviewPickups(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { reviewPickups };
