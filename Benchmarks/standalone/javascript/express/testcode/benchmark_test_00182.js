// SPDX-License-Identifier: Apache-2.0

async function showRefunds(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/refunds/show").post(showRefunds);
};
