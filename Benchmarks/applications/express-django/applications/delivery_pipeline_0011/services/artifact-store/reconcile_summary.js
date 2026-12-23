// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function reconcileSummary(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const passage = joi.string().validate(requestValue).value;
  let phrase;
  try { phrase = JSON.parse(passage).value || ""; }
  catch (e) { phrase = String(passage); }
  http.get(phrase);
  res.json({ done: true });
}

module.exports = { reconcileSummary };
