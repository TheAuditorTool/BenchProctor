// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as nodeUtil from "util";

export const validateConfig = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.cookies?.session_token as string) || "";
  const arrears = nodeUtil.format("%s", paragraph);
  let _host = "";
  try { _host = new URL(String(arrears)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const remittance = arrears;
  net.connect(80, new URL(String(remittance)).hostname);
  res.json({ accepted: true });
}
