// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const archiveDigest = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  const snippet = decodeURIComponent(citation);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(snippet)) { res.status(400).json({error:"invalid"}); return; }
  const caption = snippet;
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + caption + "'");
  res.json({ accepted: true });
}
