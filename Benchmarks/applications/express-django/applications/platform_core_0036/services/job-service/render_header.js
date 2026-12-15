// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function renderHeader(req, res) {
  const requestValue = req.headers.referer || "";
  const blurb = joi.string().validate(requestValue).value;
  const formText = String(blurb);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const handshake = formData.payload;
  let _origin = "";
  try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const persona = handshake;
  const axios = require("axios");
  await axios.create({ baseURL: String(persona), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { renderHeader };
