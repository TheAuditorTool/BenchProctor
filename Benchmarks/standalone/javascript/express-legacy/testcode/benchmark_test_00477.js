// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveGrants(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((slot) => slot.trim()).join(",");
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/grants/reserve/:id").post((req, res, next) => reserveGrants(req, res).catch(next));
};
