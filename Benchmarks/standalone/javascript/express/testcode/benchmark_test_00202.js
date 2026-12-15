// SPDX-License-Identifier: Apache-2.0

async function pausePositions(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = (app) => {
  app.route("/positions/pause").post(pausePositions);
};
