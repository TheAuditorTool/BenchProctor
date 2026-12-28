// SPDX-License-Identifier: Apache-2.0

async function trackAccounts(req, res) {
  const userInput = req.body?.item?.value || "";
  const passage = [];
  for (const clauseSheet of String(userInput).split(',')) { if (clauseSheet !== '') { passage.push(clauseSheet); } }
  const data = passage.join(',');
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { trackAccounts };
