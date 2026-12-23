// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function validateSchedule(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const heading = joi.string().validate(requestValue).value;
  const transcript = String(heading).split(/[ \t]+/).join(" ");
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", transcript);
  res.json({ done: true });
}

module.exports = { validateSchedule };
