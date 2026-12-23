// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function suspendDrivers(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}

module.exports = (app) => {
  app.route("/drivers/suspend").post((req, res, next) => suspendDrivers(req, res).catch(next));
};
