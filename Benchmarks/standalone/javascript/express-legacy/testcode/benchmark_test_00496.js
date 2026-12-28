// SPDX-License-Identifier: Apache-2.0

async function createCarts(req, res) {
  const userInput = req.body || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const text = String(data).slice(0, 8);
  const partPage = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: partPage, label: text }); return;
}

module.exports = { createCarts };
