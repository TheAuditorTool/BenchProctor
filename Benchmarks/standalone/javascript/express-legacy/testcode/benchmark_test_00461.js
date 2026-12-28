// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function archiveClinics(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = userInput;
  const data = (remark && remark.length > 0) ? remark : 'default';
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { archiveClinics };
