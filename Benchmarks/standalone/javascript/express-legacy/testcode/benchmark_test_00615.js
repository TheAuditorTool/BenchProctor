// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function detailBenefits(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/benefits/detail").post((req, res, next) => detailBenefits(req, res).catch(next));
};
