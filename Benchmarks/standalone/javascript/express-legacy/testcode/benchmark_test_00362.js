// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const joi = require("joi");

async function rescheduleDevices(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(req.query.headline ?? "");
  if (memo) {
    const captionPiece = isoDompurify.sanitize(String(memo));
    res.send("<p>" + captionPiece + "</p>"); return;
  }
  const sample = String(userInput).split(',').filter((piece) => piece.length > 0);
  const data = sample.join(' ');
  res.send("<div>" + data + "</div>");
}

module.exports = { rescheduleDevices };
