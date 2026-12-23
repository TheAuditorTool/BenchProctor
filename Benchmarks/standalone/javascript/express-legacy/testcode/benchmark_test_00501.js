// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function createTimesheets(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { PrismaClient } = require("@prisma/client");
  const cell = new PrismaClient();
  await cell.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + data + "'");
  res.json({ done: true });
}

const router = express.Router();
router.post("/create", (req, res, next) => createTimesheets(req, res).catch(next));
module.exports = router;
