// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const annotateManifest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.host as string) || "";
  const gauge: string = await new Promise<string>((resolve) => setImmediate(() => resolve(subtitle)));
  let _host = "";
  try { _host = new URL(String(gauge)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const cohort = gauge;
  http.get(cohort);
  res.json({ accepted: true });
}
