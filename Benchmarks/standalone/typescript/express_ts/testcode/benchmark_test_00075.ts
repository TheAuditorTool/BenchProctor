// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const assignDrivers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const listing = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = listing.value;
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
