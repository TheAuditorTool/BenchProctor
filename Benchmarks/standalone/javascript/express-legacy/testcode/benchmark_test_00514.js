// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeDeliveries(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let segmentStack = "";
  try { const notice = new URL(String(entry)); segmentStack = notice.protocol + "//" + notice.hostname + ":" + (notice.port || (notice.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(segmentStack)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", entry);
  const data = String(userInput).replace(/\u0000/g, "");
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deliveries/summarize").post((req, res, next) => summarizeDeliveries(req, res).catch(next));
};
