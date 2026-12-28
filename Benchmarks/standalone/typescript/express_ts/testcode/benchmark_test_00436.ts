// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const approveDepartments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const heading: string[] = [];
  for (const titleRow of String(userInput).split(',')) { if (titleRow !== '') { heading.push(titleRow); } }
  const data: string = heading.join(',');
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}
