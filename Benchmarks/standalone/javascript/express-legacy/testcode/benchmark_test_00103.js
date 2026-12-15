// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");

async function rescheduleSurveys(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/surveys/reschedule").post((req, res, next) => rescheduleSurveys(req, res).catch(next));
};
