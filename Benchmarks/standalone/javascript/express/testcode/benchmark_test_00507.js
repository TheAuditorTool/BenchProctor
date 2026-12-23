// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function splitSubscriptions(req, res) {
  const requestValue = req.params.id || "";
  const topic = zod.z.string().safeParse(requestValue);
  const userInput = topic.success ? topic.data : requestValue;
  const captionGroup = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = captionGroup.value;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { splitSubscriptions };
