// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const annotateIndex = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body?.field as string) || "";
  const transcript = decodeURIComponent(synopsis);
  JSON.parse(transcript);
  res.json({ accepted: true });
}
