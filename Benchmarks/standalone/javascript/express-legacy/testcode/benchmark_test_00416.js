// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function notifySuppliers(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((phraseSlip) => phraseSlip.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

module.exports = { notifySuppliers };
