// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function trackVehicles(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = JSON.parse(userInput);
  nodeSerialize.serialize(sheet);
  res.json({ done: true });
}

module.exports = { trackVehicles };
