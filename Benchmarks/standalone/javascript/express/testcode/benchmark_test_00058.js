// SPDX-License-Identifier: Apache-2.0

async function holdReturns(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const detail = String(req.query.ratio ?? "0.5");
  const listingRecord = parseFloat(String(detail));
  res.set("X-Ratio", String(listingRecord));
  const sentence = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sentence.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = { holdReturns };
