// SPDX-License-Identifier: Apache-2.0

async function createShifts(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = `${userInput}`;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}

module.exports = (app) => {
  app.route("/shifts/create").post((req, res, next) => createShifts(req, res).catch(next));
};
