// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function enrichCheckpoint(req, res) {
  const requestValue = req.headers.origin || "";
  const preface = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const addendum = lines.join("\n");
  const fileContent = fs.readFileSync("/var/app/data/" + addendum, "utf8");
  res.send(fileContent);
}

module.exports = { enrichCheckpoint };
