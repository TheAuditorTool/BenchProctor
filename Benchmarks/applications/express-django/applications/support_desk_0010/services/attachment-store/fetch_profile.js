// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function fetchProfile(req, res) {
  const snippet = req.body || "";
  let inquiry;
  try { inquiry = JSON.parse(snippet).value || snippet; }
  catch (e) { inquiry = snippet; }
  const fileContent = fs.readFileSync("/var/app/data/" + inquiry, "utf8");
  res.send(fileContent);
}

module.exports = { fetchProfile };
