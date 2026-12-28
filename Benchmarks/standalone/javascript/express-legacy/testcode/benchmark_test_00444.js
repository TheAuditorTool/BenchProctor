// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function reconcilePlans(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  function condensePage(slot) { return String(slot).normalize("NFC"); }
  const data = condensePage(userInput);
  const headingEntry = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!headingEntry.success) { res.status(400).json({error:"invalid"}); return; }
  const listingStrip = headingEntry.data;
  req.app.locals.announcement = String(listingStrip);
  res.json({ done: true });
}

const router = express.Router();
router.post("/reconcile", (req, res, next) => reconcilePlans(req, res).catch(next));
module.exports = router;
