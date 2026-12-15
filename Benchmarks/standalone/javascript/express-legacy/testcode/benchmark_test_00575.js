// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function estimateFacilities(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.set("announcement", String(processed));
  res.json({ done: true });
}

module.exports = { estimateFacilities };
