// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function cancelTrainings(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const elementLot = new Map([["value", String(userInput)]]);
  const data = elementLot.get("value") ?? "";
  const phraseStack = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(phraseStack), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { cancelTrainings };
