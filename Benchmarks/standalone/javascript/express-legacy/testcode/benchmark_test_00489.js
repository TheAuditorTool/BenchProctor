// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function closePrescriptions(req, res) {
  const requestValue = req.params.id || "";
  const chunk = zod.z.string().safeParse(requestValue);
  const userInput = chunk.success ? chunk.data : requestValue;
  const data = `${userInput}`;
  const postingGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(postingGroup) + "\n");
  res.json({ done: true });
}

module.exports = { closePrescriptions };
