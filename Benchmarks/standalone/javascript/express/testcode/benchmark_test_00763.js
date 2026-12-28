// SPDX-License-Identifier: Apache-2.0

async function planCategories(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = decodeURIComponent(userInput);
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { planCategories };
