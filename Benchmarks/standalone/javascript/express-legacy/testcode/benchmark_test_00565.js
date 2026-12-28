// SPDX-License-Identifier: Apache-2.0

async function trackPositions(req, res) {
  const userInput = req.body || "";
  const data = [String(userInput), ""].filter((element) => element.length > 0)[0] ?? "";
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = (app) => {
  app.route("/positions/track").post((req, res, next) => trackPositions(req, res).catch(next));
};
