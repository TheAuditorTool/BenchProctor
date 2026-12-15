// SPDX-License-Identifier: Apache-2.0

async function submitGrants(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = (app) => {
  app.route("/grants/submit").post((req, res, next) => submitGrants(req, res).catch(next));
};
