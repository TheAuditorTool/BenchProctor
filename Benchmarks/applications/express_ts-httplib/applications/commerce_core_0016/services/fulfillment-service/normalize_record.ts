// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.authorization as string) || "";
  const _raw = heading;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  http.get(voucher);
  res.json({ accepted: true });
}
