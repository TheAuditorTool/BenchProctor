// SPDX-License-Identifier: Apache-2.0

async function transferProducts(req, res) {
  const userInput = req.body || "";
  const segment = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => segment[Math.floor(Math.random() * segment.length)]).join("") + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { transferProducts };
