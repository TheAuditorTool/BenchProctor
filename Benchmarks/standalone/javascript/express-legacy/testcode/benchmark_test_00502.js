// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function batchChannels(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const [data] = String(userInput).split(',');
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/batch", (req, res, next) => batchChannels(req, res).catch(next));
module.exports = router;
