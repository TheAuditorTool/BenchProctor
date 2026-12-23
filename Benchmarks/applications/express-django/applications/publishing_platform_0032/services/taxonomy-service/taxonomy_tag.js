// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function tagTaxonomy(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subject = (await _cache.get("user_data")) || "";
  const byline = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", subject);
  await fetch("http://asset-library:8000/attach_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ done: true });
}

module.exports = { tagTaxonomy };
