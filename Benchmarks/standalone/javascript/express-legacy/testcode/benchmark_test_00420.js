// SPDX-License-Identifier: Apache-2.0

async function rateVenues(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

module.exports = rateVenues;
