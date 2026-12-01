// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichWebhook = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body.field as string) || "";
  const _raw = heading;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const caption = handshake;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + caption + "</section>"); return;
}
