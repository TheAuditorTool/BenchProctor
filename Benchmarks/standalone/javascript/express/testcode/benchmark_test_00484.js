// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function restoreClaims(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const noticeUnit = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = noticeUnit.value;
  const stripRow = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(stripRow), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { restoreClaims };
