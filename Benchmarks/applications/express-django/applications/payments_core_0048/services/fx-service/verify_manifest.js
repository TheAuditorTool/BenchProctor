// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function verifyManifest(req, res) {
  const requestValue = req.headers.origin || "";
  const tagline = joi.string().validate(requestValue).value;
  const payload = { raw: tagline, get value() { return String(this.raw).normalize("NFC"); } };
  const disbursement = payload.value;
  fs.writeFileSync("/var/uploads/" + disbursement, "data");
  res.json({ done: true });
}

module.exports = { verifyManifest };
