// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const batchBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const sample = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (sample) {
    const excerptPage = sample[1];
    res.json({ domain: excerptPage }); return;
  } else { res.status(400).json({ error: "not an email address" }); return; }
  res.json({ accepted: true });
}
