// SPDX-License-Identifier: Apache-2.0

async function tallyTrainings(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  let phrase;
  try { phrase = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (phrase && phrase.address && typeof phrase.address.city === "string") {
    const recordStack = phrase.address.city.toUpperCase();
    res.json({ city: recordStack }); return;
  } else { res.status(422).json({ error: "address missing" }); return; }
  res.json({ done: true });
}

module.exports = { tallyTrainings };
