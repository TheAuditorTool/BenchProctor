// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const isoDompurify = require("isomorphic-dompurify");

async function formatStream(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const citation = _requestDoc.value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const rendition = nodeUtil.format("%s", citation);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + rendition + "</section>"); return;
}

module.exports = { formatStream };
