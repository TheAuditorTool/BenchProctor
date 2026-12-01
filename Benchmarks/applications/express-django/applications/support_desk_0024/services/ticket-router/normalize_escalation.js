// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function normalizeEscalation(req, res) {
  const summary = req.headers["user-agent"] || "";
  const formData = Object.freeze({ payload: summary });
  const grievance = formData.payload;
  const inquiry = "/var/app/data/" + path.basename(grievance);
  fs.writeFileSync(inquiry, "data");
  res.json({ done: true });
}

module.exports = { normalizeEscalation };
