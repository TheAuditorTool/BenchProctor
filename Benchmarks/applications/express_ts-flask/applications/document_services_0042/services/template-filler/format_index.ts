// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatIndex = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.authorization as string) || "";
  const addendum = Buffer.from(subtitle, "hex").toString();
  JSON.parse(addendum);
  res.json({ accepted: true });
}
