// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.query.id as string) || "";
  JSON.parse(phrase);
  res.json({ accepted: true });
}
