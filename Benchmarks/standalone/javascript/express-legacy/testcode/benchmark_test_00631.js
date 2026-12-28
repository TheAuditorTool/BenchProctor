// SPDX-License-Identifier: Apache-2.0

async function mergeMenus(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/menus/merge").post((req, res, next) => mergeMenus(req, res).catch(next));
};
