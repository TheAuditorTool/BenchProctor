// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderSummary = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.host as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(note);
  const ledger: string = readInput();
  JSON.parse(ledger);
  res.json({ accepted: true });
}
