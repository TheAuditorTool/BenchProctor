// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function publishPolicy(req, res) {
  const requestValue = req.headers.accept || "";
  const blurb = joi.string().validate(requestValue).value;
  const payload = { raw: blurb, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  await fetch(String(persona), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { publishPolicy };
