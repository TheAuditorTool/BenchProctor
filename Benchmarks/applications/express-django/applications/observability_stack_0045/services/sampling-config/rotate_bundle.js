// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function rotateBundle(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const heading = joi.string().validate(requestValue).value;
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(heading);
  const cohort = _carrier.value;
  const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
  http.get(gauge);
  res.json({ done: true });
}

module.exports = { rotateBundle };
