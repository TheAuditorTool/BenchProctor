// SPDX-License-Identifier: Apache-2.0

async function notifyVisits(req, res) {
  const userInput = req.headers.host || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

module.exports = { notifyVisits };
