// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const reconcileManifest = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.authorization as string) || "";
  const formData = Object.freeze({ payload: tagline });
  const ledger = formData.payload;
  let _host = "";
  try { _host = new URL(String(ledger)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const disbursement = ledger;
  net.connect(80, new URL(String(disbursement)).hostname);
  res.json({ accepted: true });
}
