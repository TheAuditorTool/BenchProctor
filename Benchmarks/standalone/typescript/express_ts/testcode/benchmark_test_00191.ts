// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const tallyWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body?.variables?.input) as string) || "";
  req.app.set("announcement", String(userInput));
  res.json({ accepted: true });
}
