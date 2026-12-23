// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function suspendGrants(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function gatherItem(subject) { return String(subject).normalize("NFC"); }
  const data = gatherItem(userInput);
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/grants/suspend").post((req, res, next) => suspendGrants(req, res).catch(next));
};
