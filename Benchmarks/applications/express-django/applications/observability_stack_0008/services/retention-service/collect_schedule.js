// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function collectSchedule(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const gauge = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", preface);
  const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
  const axios = require("axios");
  await axios.create({ baseURL: String(cohort), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { collectSchedule };
