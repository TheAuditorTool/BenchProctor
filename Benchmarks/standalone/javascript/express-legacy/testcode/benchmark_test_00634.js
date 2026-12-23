// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function schedulePartners(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const snapshot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(snapshot);
  res.json({ done: true });
}

module.exports = { schedulePartners };
