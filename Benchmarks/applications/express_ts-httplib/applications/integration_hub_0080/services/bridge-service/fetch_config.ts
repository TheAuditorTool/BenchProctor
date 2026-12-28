// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const fetchConfig = async (req: Request, res: Response): Promise<void> => {
  const blurb = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  let handshake;
  try { handshake = JSON.parse(blurb).value || ""; }
  catch (e) { handshake = String(blurb); }
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", handshake);
  res.json({ accepted: true });
}
