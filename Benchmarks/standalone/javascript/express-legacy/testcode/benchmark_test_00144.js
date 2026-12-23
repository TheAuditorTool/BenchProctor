// SPDX-License-Identifier: Apache-2.0

async function tallyPromotions(req, res) {
  const userInput = req.body || "";
  const quantities = String(userInput).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

module.exports = (app) => {
  app.route("/promotions/tally").post((req, res, next) => tallyPromotions(req, res).catch(next));
};
