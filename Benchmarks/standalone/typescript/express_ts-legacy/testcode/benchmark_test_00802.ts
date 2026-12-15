// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const mergeDispatches = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _prisma = new PrismaClient();
  const name = (await _prisma.user.findUnique({ where: { id: parseInt(String(userInput), 10) } }))!.name;
  res.json({ name }); return;
}

export default mergeDispatches;
