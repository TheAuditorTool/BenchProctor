// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { createClient } from "redis";

export const formatPolicy = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const synopsis = (await _cache.get("user_data")) || "";
  const citation = new TextDecoder("utf-8").decode(Buffer.from(synopsis, "utf-8"));
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + citation + "'");
  res.json({ accepted: true });
}
