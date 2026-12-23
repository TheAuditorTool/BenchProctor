// SPDX-License-Identifier: Apache-2.0

async function restorePromotions(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const text = String(userInput).slice(0, 8);
  const phraseEntry = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: phraseEntry, label: text }); return;
}

module.exports = (app) => {
  app.route("/promotions/restore").post(restorePromotions);
};
