// SPDX-License-Identifier: Apache-2.0

async function confirmVenues(req, res) {
  const userInput = req.query.id || "";
  const data = `${userInput}`;
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label }); return;
}

module.exports = { confirmVenues };
