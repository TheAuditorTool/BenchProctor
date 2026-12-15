// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function updateRewards(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { updateRewards };
