// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeManifest(req, res) {
  const requestValue = req.headers.origin || "";
  const caption = joi.string().validate(requestValue).value;
  const text = String(caption);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const remittance = collected.join('');
  const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  await fetch(String(dunning), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { summarizeManifest };
