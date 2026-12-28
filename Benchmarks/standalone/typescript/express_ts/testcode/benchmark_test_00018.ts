// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const closeAssets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.multipart_field as string) || "";
  const data = decodeURIComponent(userInput);
  const fragmentBatch = parseFloat(String(data));
  console.info("user action: " + String(fragmentBatch));
  res.json({ accepted: true });
}
