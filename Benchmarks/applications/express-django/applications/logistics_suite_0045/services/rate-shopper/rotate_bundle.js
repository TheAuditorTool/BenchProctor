// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rotateBundle(req, res) {
  const preface = req.query.id || "";
  let parcel;
  try { parcel = JSON.parse(preface).value || preface; }
  catch (e) { parcel = preface; }
  const fileContent = fs.readFileSync("/var/app/data/" + parcel, "utf8");
  res.send(fileContent);
}

module.exports = { rotateBundle };
