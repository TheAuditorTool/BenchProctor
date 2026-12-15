// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");

async function publishBundle(req, res) {
  const notice = (await require("./shared").mq.receive("app-events"));
  const addendum = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", notice);
  const _record = JSON.parse(addendum);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { publishBundle };
