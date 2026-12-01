// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const loadWindow = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["user-agent"] as string) || "";
  const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
  const summary = tokens.join(' ');
  res.send("<div>" + summary + "</div>");
}
