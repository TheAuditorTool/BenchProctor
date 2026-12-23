// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function resumeEnrollments(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = column.value;
  const listingStrip = JSON.parse(data);
  nodeSerialize.serialize(listingStrip);
  res.json({ done: true });
}

module.exports = { resumeEnrollments };
