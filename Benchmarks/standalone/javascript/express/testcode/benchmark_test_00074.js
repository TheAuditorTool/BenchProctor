// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function mergeRegistrations(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + data + "'");
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge", mergeRegistrations);
module.exports = router;
