// SPDX-License-Identifier: Apache-2.0

async function finalizeRewards(req, res) {
  const userInput = req.headers.authorization || "";
  const section = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
  await fetch(String(section), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { finalizeRewards };
