// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function confirmParcels(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = (app) => {
  app.route("/parcels/confirm").post(confirmParcels);
};
