// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pricePackages(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const sentence = parseFloat(String(data));
  req.session.data = String(sentence);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/packages/price").post((req, res, next) => pricePackages(req, res).catch(next));
};
