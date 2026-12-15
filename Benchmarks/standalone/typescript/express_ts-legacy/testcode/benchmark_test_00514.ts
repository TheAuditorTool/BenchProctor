// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const scheduleCoupons = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
  res.json({ domain }); return;
}
