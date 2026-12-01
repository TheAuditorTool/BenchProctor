// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildProfile = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body?.payload as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(summary);
  const remittance: string = readInput();
  res.send("<div>" + remittance + "</div>");
}
