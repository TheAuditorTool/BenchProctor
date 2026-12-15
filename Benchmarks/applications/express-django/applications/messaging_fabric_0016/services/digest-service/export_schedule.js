// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function exportSchedule(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const tokens = String(transcript).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  const _clean = isoDompurify.sanitize(String(bulletin));
  const caption = _clean;
  res.send("<div>" + caption + "</div>");
}

module.exports = { exportSchedule };
