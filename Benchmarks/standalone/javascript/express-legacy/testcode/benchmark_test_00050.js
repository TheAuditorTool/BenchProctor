// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function planEvents(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.cookie("__Host-language", languageParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  function gatherLot(topic) { return String(topic).normalize("NFC"); }
  const data = gatherLot(userInput);
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/events/plan").post((req, res, next) => planEvents(req, res).catch(next));
};
