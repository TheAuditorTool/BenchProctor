// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import lodash from "lodash";

export const reschedulePurchases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const portion = zod.z.string().safeParse(requestValue);
  const userInput = portion.success ? portion.data : requestValue;
  const headingPage = String(userInput).split(',').filter((excerpt) => excerpt.length > 0);
  const data = headingPage.join(' ');
  const note = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...note]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
