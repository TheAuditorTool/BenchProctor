// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createDevices = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (emailMatch) {
    const domain = emailMatch[1];
    res.json({ domain }); return;
  } else { res.status(400).json({ error: "not an email address" }); return; }
  res.json({ accepted: true });
}
