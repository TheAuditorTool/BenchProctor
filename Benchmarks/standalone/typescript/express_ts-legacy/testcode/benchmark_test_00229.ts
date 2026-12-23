// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const confirmDonations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  const field = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = field;
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
