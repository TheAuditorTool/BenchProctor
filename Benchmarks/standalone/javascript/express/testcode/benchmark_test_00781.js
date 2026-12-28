// SPDX-License-Identifier: Apache-2.0

async function unlockForecasts(req, res) {
  const userInput = req.headers.authorization || "";
  await fetch(String(userInput), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { unlockForecasts };
