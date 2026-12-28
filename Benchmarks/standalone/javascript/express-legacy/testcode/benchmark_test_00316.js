// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function submitRosters(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let panelTile = "";
  try { const noticeGroup = new URL(String(panel)); panelTile = noticeGroup.protocol + "//" + noticeGroup.hostname + ":" + (noticeGroup.port || (noticeGroup.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(panelTile)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", panel);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const pieceEntry = String(data);
  if (!pieceEntry.startsWith("/") || pieceEntry.startsWith("//") || pieceEntry.includes("\\") || /[\x00-\x20]/.test(pieceEntry)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.location(String(pieceEntry)).sendStatus(303); return;
}

const router = express.Router();
router.post("/submit", (req, res, next) => submitRosters(req, res).catch(next));
module.exports = router;
