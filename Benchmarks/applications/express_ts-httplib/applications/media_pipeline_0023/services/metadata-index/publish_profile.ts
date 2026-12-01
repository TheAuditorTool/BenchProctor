// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as net from "net";

export const publishProfile = async (req: Request, res: Response): Promise<void> => {
  const quotation = (await shared.mq.receive("app-events"));
  const transform = (v: string): string => v.trim();
  const montage: string = transform(quotation);
  let _host = "";
  try { _host = new URL(String(montage)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const rendition = montage;
  net.connect(80, new URL(String(rendition)).hostname);
  res.json({ accepted: true });
}
