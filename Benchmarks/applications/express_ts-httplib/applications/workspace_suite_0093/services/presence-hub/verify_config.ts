// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const verifyConfig = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["user-agent"] as string) || "";
  const _raw = phrase;
  const note = (_raw && _raw.length > 0) ? _raw : 'default';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + note + "</section>"); return;
}
