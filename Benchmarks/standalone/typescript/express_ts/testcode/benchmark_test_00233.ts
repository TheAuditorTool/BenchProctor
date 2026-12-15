// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createInspections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
