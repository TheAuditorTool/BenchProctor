// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function reviewShipments(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  crypto.createHash("md5").update(userInput).digest("hex");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/shipments/review").post((req, res, next) => reviewShipments(req, res).catch(next));
};
