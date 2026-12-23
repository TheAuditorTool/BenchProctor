// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reopenAppointments(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const themeParam = String(req.query.theme ?? "light");
  res.cookie("theme", themeParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { reopenAppointments };
