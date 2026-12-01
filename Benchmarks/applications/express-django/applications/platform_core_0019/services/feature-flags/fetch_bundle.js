// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function fetchBundle(req, res) {
  const passage = req.body || "";
  const persona = nodeUtil.format("%s", passage);
  res.send("<div>" + persona + "</div>");
}

module.exports = { fetchBundle };
