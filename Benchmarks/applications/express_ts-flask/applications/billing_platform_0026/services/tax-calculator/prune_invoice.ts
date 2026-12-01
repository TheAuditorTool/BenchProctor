// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const pruneInvoice = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.multipart_field as string) || "";
  const remittance = String(subtitle).split(/[ \t]+/).join(" ");
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const arrears = remittance;
  http.get(arrears);
  res.json({ accepted: true });
}
