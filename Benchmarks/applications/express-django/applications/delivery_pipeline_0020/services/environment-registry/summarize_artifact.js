// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function summarizeArtifact(req, res) {
  const requestValue = req.headers.origin || "";
  const summary = joi.string().validate(requestValue).value;
  const notice = /^([\s\S]*)$/.exec(String(summary))[1];
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + notice);
  res.json({ done: true });
}

module.exports = { summarizeArtifact };
