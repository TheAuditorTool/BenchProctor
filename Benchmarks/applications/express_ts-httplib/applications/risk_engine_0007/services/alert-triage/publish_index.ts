// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const publishIndex = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-custom-header"] as string) || "";
  const formData = Object.freeze({ payload: headline });
  const verdict = formData.payload;
  let _host = "";
  try { _host = new URL(String(verdict)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = verdict;
  http.get(grievance);
  res.json({ accepted: true });
}
