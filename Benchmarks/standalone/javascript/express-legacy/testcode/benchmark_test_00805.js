// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rateLocations(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const themeParam = String(req.query.theme ?? "light");
  res.cookie("__Secure-theme", themeParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const data = String(userInput).replace(/\u0000/g, "");
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/locations/rate").post((req, res, next) => rateLocations(req, res).catch(next));
};
