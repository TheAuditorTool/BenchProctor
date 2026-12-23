// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function notifyBids(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(userInput).split(',').filter((draftStack) => draftStack.length > 0);
  const data = cell.join(' ');
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (profile && profile.address && typeof profile.address.city === "string") {
    const city = profile.address.city.toUpperCase();
    res.json({ city }); return;
  } else { res.status(422).json({ error: "address missing" }); return; }
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/bids/notify").post((req, res, next) => notifyBids(req, res).catch(next));
};
