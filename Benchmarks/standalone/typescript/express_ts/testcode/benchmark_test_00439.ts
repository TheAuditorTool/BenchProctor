// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const transferCredits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const unfoldLine = (item: string): string => item.trim();
  const data: string = unfoldLine(userInput);
  const elementRow = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const row = (await elementRow.user.findUnique({ where: { id: parseInt(String(data), 10) } }))!.name;
  res.json({ name: row }); return;
}
