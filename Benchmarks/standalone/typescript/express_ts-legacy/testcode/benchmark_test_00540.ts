// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const assignDeliveries = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body.variables?.input) as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  const title = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.locals.announcement = String(title);
  res.json({ accepted: true });
}
