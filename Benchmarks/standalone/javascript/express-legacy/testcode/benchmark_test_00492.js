// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function createCoupons(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(isoDompurify.sanitize(String(caption))); return; }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const _clean = isoDompurify.sanitize(String(data));
  const processed = _clean;
  res.send("<div>" + processed + "</div>");
}

module.exports = { createCoupons };
