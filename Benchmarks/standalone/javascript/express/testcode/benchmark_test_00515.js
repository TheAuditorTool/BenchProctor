// SPDX-License-Identifier: Apache-2.0

async function suspendAccounts(req, res) {
  const userInput = req.body?.item?.value || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { suspendAccounts };
