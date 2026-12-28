// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function reconcileBadges(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(req.query.skin ?? "config.json");
  let headingPage = "";
  try { headingPage = fs.realpathSync(path.resolve("/var/app/data", element)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!headingPage.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(headingPage) ? "custom" : "standard");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (networkFault) { data = userInput; }
  let noteStrip = "";
  try { noteStrip = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!noteStrip.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(noteStrip).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { reconcileBadges };
