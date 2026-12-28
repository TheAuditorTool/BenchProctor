// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function fetchHeader(req, res) {
  const requestValue = req.headers.referer || "";
  const note = joi.string().validate(requestValue).value;
  const text = String(note);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const footnote = collected.join('');
  http.get(footnote);
  res.json({ done: true });
}

module.exports = { fetchHeader };
