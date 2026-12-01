// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { PrismaClient } from "@prisma/client";

export const archiveSchedule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await shared.mq.receive("app-events"));
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(subtitle);
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + handshake + "'");
  res.json({ accepted: true });
}
