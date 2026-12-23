// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergeDonations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const record = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = record;
  const phraseGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(req.session, { data: String(phraseGroup), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
