// SPDX-License-Identifier: Apache-2.0

async function unlockReviews(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = userInput != null ? userInput : '';
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents }); return;
}

module.exports = { unlockReviews };
