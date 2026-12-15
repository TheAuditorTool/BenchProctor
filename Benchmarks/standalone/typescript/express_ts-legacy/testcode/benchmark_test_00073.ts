// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const planClaims = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}
