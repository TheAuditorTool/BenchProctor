// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reopenBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const domain = String(userInput).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
  res.json({ domain }); return;
}
