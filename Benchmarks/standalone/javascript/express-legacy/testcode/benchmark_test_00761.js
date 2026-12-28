// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function approvePositions(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Secure-token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/positions/approve").post((req, res, next) => approvePositions(req, res).catch(next));
};
