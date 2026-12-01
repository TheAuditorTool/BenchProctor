// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rotateIndex = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.authorization as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(paragraph);
  const backorder: string = readInput();
  JSON.parse(backorder);
  res.json({ accepted: true });
}
