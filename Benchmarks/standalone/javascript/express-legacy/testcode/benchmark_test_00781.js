// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function mergeSurveys(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { mergeSurveys };
