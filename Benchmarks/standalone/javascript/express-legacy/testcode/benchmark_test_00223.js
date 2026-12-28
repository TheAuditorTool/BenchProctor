// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function scheduleTasks(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = row.value;
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { scheduleTasks };
