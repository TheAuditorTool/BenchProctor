// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function exportArticle(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const formText = String(synopsis);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const byline = formData.payload;
  const addendum = "/var/app/data/" + path.basename(byline);
  fs.renameSync("/var/app/uploads/incoming.part", addendum);
  res.json({ done: true });
}

module.exports = { exportArticle };
