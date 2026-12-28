// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

async function mergeCollections(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  function unfoldEntry(passage) { return String(passage).normalize("NFC"); }
  const data = unfoldEntry(userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = mergeCollections;
