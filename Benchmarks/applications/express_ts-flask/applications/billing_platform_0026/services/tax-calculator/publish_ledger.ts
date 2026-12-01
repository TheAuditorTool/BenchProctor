// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishLedger = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.field as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(subtitle);
  const remittance: string = readInput();
  JSON.parse(remittance);
  res.json({ accepted: true });
}
