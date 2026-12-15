// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function pauseCourses(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  net.connect(80, new URL(String(userInput)).hostname);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/courses/pause").post((req, res, next) => pauseCourses(req, res).catch(next));
};
