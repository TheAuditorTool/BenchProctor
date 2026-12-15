// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const publishIndex = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.payload as string) || "";
  const parcel = transcript != null ? transcript : '';
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + parcel + "'");
  res.json({ accepted: true });
}
