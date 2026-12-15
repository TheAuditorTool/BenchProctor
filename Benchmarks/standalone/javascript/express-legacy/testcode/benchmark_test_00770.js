// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function publishPrescriptions(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/prescriptions/publish").post((req, res, next) => publishPrescriptions(req, res).catch(next));
};
