// SPDX-License-Identifier: Apache-2.0

async function priceVisits(req, res) {
  const userInput = req.body.field || "";
  const scaleParam = String(req.query.scale ?? "1.5");
  const scaleParsedNum = parseFloat(String(scaleParam));
  res.set("X-Scale", String(scaleParsedNum));
  const data = [String(userInput), ""].filter((phrase) => phrase.length > 0)[0] ?? "";
  eval(data);
  res.json({ done: true });
}

module.exports = priceVisits;
