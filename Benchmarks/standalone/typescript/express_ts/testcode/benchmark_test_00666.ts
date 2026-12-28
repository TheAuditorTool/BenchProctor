// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const scheduleCarriers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const arrangeSlip = (item: string): string => item.trim();
  const data: string = arrangeSlip(userInput);
  const passageCard = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const sheet = (await passageCard.user.findUnique({ where: { id: parseInt(String(data), 10) } }));
  if (sheet) {
    const clauseStrip = sheet.name;
    res.json({ name: clauseStrip }); return;
  } else { res.status(404).json({ error: "account not found" }); return; }
}

const router = Router();
router.post("/schedule", scheduleCarriers);
export default router;
