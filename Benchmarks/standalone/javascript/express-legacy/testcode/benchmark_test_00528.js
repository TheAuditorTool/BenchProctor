// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function assignMemberships(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  const { Script } = vm;
  new Script(String(parsedNum)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { assignMemberships };
