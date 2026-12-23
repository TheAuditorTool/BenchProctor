// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function publishReport(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const excerpt = joi.string().validate(requestValue).value;
  const dossier = String(excerpt).replace(/\u0000/g, "");
  fs.writeFileSync("/var/uploads/" + dossier, "data");
  res.json({ done: true });
}

module.exports = { publishReport };
