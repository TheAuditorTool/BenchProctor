// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveDelivery(req, res) {
  const memo = req.headers.origin || "";
  const bulletin = String(memo).replace(/\u0000/g, "");
  fs.writeFileSync("/var/uploads/" + bulletin, "data");
  res.json({ done: true });
}

module.exports = { archiveDelivery };
