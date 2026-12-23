// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function resolveCheckpoint(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const blurb = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(blurb) });
  const inquiry = options.value;
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
  http.get(grievance);
  res.json({ done: true });
}

module.exports = { resolveCheckpoint };
