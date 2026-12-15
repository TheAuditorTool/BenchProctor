// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function reconcileProposals(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/proposals/reconcile").post((req, res, next) => reconcileProposals(req, res).catch(next));
};
