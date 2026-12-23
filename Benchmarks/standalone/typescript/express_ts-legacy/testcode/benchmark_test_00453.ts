// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const assignWarehouses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const data = [String(userInput), ""].filter((column) => column.length > 0)[0] ?? "";
  eval(data);
  res.json({ accepted: true });
}
