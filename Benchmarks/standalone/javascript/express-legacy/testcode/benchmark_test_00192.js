// SPDX-License-Identifier: Apache-2.0

async function reopenAllocations(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  const summary = String(data).slice(0, 8);
  const contentCard = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: contentCard, label: summary }); return;
}

module.exports = { reopenAllocations };
