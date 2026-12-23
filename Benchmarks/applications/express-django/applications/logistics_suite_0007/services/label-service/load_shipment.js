// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function loadShipment(req, res) {
  const requestValue = req.body.field || "";
  const footnote = joi.string().validate(requestValue).value;
  const consignment = /^([\s\S]*)$/.exec(String(footnote))[1];
  if (!/^(asc|desc|name|created)$/.test(String(consignment))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + consignment, "utf8");
  res.send(fileContent);
}

module.exports = { loadShipment };
