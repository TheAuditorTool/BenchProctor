// SPDX-License-Identifier: Apache-2.0

async function updateListings(req, res) {
  const userInput = req.body || "";
  const quantities = String(userInput).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

module.exports = { updateListings };
