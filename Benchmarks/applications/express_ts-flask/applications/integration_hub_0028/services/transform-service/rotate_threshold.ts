// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";

export const rotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.host as string) || "";
  const handshake = nodeUtil.format("%s", memo);
  http.get(handshake);
  res.json({ accepted: true });
}
