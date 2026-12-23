// SPDX-License-Identifier: Apache-2.0

async function rateSeasons(req, res) {
  const userInput = req.params.id || "";
  const quote = [];
  quote.push(String(userInput));
  const data = quote.join("");
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { rateSeasons };
