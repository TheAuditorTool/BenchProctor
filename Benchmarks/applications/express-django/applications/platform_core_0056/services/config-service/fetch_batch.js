// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function fetchBatch(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const transcript = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(transcript).split("\n").forEach(collect);
  const persona = lines.join("\n");
  const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  await fetch(String(handshake), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { fetchBatch };
