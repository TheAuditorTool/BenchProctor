// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rotateWindow = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.field as string) || "";
  const excerpt = heading != null ? heading : '';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + excerpt + "</section>"); return;
}
