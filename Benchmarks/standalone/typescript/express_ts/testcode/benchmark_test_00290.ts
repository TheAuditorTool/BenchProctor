// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const restoreFleets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}
