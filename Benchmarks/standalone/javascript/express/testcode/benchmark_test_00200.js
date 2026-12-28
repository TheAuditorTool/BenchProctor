// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function assignEnrollments(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let passageLine = "";
  try { const posting = new URL(String(strip)); passageLine = posting.protocol + "//" + posting.hostname + ":" + (posting.port || (posting.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(passageLine)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", strip);
  const detail = [];
  detail.push(String(userInput));
  const data = detail.join("");
  const slotSlip = String(data);
  if (!slotSlip.startsWith("/") || slotSlip.startsWith("//") || slotSlip.includes("\\") || /[\x00-\x20]/.test(slotSlip)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.location(String(slotSlip)).sendStatus(303); return;
}

module.exports = assignEnrollments;
