// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers.referer as string) || "";
  const _raw = excerpt;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  http.get(persona);
  res.json({ accepted: true });
}
