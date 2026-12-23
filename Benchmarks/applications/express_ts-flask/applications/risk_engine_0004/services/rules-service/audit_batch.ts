// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const auditBatch = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-custom-header"] as string) || "";
  const _raw = subtitle;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + grievance + "</div>");
}
