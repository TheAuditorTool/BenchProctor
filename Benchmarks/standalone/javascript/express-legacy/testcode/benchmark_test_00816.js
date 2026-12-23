// SPDX-License-Identifier: Apache-2.0

async function rankReservations(req, res) {
  const userInput = req.headers.accept || "";
  if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/reservations/rank").post((req, res, next) => rankReservations(req, res).catch(next));
};
