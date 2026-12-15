// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeCarriers(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const targetUrl = data;
  res.status(302).set("Location", String(targetUrl)).end(); return;
}

module.exports = (app) => {
  app.route("/carriers/prioritize").post((req, res, next) => prioritizeCarriers(req, res).catch(next));
};
