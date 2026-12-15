// SPDX-License-Identifier: Apache-2.0

async function reserveWarehouses(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  res.json({ token }); return;
}

module.exports = { reserveWarehouses };
