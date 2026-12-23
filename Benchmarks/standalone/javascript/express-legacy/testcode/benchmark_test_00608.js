// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function rankPrices(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = cell;
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/prices/rank").post((req, res, next) => rankPrices(req, res).catch(next));
};
