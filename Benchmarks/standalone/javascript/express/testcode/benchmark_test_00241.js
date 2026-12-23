// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function extendRewards(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const posting = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const clauseBatch = posting.get(String(data));
  if (clauseBatch === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(clauseBatch)).hostname);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/rewards/extend").post(extendRewards);
};
