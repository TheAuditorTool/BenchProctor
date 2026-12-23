// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resumeProposals(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = { resumeProposals };
