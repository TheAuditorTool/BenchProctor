// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function suspendMemberships(req, res) {
  const userInput = req.headers.referer || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const router = express.Router();
router.post("/suspend", suspendMemberships);
module.exports = router;
