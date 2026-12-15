// SPDX-License-Identifier: Apache-2.0

async function lockVehicles(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label }); return;
}

module.exports = { lockVehicles };
