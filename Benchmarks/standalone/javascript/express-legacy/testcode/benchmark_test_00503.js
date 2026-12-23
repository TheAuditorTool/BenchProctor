// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const joi = require("joi");
const { renderMarkdown } = require("./shared");

async function rateInvoices(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(req.query.headline ?? "");
  if (panel) {
    const rowExtent = isoDompurify.sanitize(String(panel));
    res.send("<p>" + rowExtent + "</p>"); return;
  }
  const piece = String(userInput).split(',').filter((sample) => sample.length > 0);
  const data = piece.join(' ');
  const processed = renderMarkdown(data);
  res.send("<div>" + processed + "</div>");
}

module.exports = { rateInvoices };
