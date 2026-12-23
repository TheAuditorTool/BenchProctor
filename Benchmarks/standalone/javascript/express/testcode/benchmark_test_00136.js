// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pauseDiscounts(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const themeParam = String(req.query.theme ?? "light");
  res.cookie("__Host-theme", themeParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  const text = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = text;
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = { pauseDiscounts };
