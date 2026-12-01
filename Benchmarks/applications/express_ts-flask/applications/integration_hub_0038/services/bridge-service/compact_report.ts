// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactReport = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.cookies?.session_token as string) || "";
  const handshake = passage != null ? passage : '';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}
