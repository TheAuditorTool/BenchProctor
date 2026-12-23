// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listSuppliers(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(userInput).split(',').filter((sentenceSlip) => sentenceSlip.length > 0);
  const data = note.join(' ');
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}

module.exports = (app) => {
  app.route("/suppliers/list").post((req, res, next) => listSuppliers(req, res).catch(next));
};
