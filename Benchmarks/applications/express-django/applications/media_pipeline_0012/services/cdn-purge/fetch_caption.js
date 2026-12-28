// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function fetchCaption(req, res) {
  const requestValue = req.headers.referer || "";
  const passage = joi.string().validate(requestValue).value;
  let rendition;
  try { rendition = JSON.parse(passage).value || passage; }
  catch (e) { rendition = passage; }
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const montage = destinations.get(String(rendition));
  if (montage === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { fetchCaption };
