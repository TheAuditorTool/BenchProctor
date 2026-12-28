// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pauseRosters(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const section = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let postingUnit = "";
  try { const posting = new URL(String(section)); postingUnit = posting.protocol + "//" + posting.hostname + ":" + (posting.port || (posting.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(postingUnit)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", section);
  const detail = [];
  detail.push(String(userInput));
  const data = detail.join("");
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { pauseRosters };
