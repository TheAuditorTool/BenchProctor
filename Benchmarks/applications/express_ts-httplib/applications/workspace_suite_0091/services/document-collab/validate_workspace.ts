// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { PrismaClient } from "@prisma/client";

export const validateWorkspace = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let heading;
  try { heading = JSON.parse(note).value || ""; }
  catch (e) { heading = String(note); }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.user.findUnique({ where: { id: Number(heading) } });
  res.json({ accepted: true });
}
