// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function duplicatePledges(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  await fetch(String(userInput), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { duplicatePledges };
