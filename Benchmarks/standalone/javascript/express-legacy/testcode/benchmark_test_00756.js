// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function createContacts(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(req.query.zoom ?? "1");
  const itemExtent = parseFloat(String(text));
  res.set("X-Zoom", String(itemExtent));
  const data = String(userInput).split(",").map((element) => element.trim()).join(",");
  const sentence = parseFloat(String(data));
  const { Script } = vm;
  new Script(String(sentence)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { createContacts };
