// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveFulfillments(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = block.value;
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reserveFulfillments };
