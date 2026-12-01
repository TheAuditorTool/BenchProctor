// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactProfile = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body.payload as string) || "";
  const handshake = `${note}`;
  const persona = handshake.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + persona + "</section>"); return;
}
