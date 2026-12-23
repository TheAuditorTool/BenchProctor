// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function rankReceipts(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topic = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let pageBlock = "";
  try { const remark = new URL(String(topic)); pageBlock = remark.protocol + "//" + remark.hostname + ":" + (remark.port || (remark.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(pageBlock)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", topic);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = { rankReceipts };
