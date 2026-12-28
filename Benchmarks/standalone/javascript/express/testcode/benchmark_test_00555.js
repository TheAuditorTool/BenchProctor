// SPDX-License-Identifier: Apache-2.0

async function holdAllocations(req, res) {
  const userInput = req.body || "";
  const data = [String(userInput), ""].filter((block) => block.length > 0)[0] ?? "";
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { holdAllocations };
