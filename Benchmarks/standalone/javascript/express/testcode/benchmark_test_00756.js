// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reassignJobs(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((column) => column.length > 0)[0] ?? "";
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}

module.exports = (app) => {
  app.route("/jobs/reassign").post(reassignJobs);
};
