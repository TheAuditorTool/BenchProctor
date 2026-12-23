// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const reconcileCategories = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const clause = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
  res.json({ domain: clause }); return;
}

export default reconcileCategories;
