// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function mergeConfig(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const excerpt = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(excerpt));
  const persona = chunks.join("");
  const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
  res.send(fileContent);
}

module.exports = { mergeConfig };
