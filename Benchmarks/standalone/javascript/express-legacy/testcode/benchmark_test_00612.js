// SPDX-License-Identifier: Apache-2.0

async function reopenPayouts(req, res) {
  const userInput = req.body || "";
  const data = [String(userInput), ""].filter((tile) => tile.length > 0)[0] ?? "";
  const quantity = parseInt(String(data), 10);
  const totalCents = quantity * 1999;
  if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents }); return;
}

module.exports = { reopenPayouts };
