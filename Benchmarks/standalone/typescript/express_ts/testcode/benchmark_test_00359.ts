// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const approveRegistrations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.multipart_field as string) || "";
  const data = decodeURIComponent(userInput);
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
