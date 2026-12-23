// SPDX-License-Identifier: Apache-2.0

async function reviewTickets(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = String(userInput);
  const noteItem = [];
  let posting = 0;
  while (posting < strip.length) { noteItem.push(strip.slice(posting, posting + 4096)); posting += 4096; }
  const data = noteItem.join('');
  res.redirect(data);
}

module.exports = { reviewTickets };
