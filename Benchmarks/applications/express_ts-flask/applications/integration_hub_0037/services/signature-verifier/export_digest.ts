// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const exportDigest = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-forwarded-host"] as string) || "";
  const handshake = heading != null ? heading : '';
  http.get(handshake);
  res.json({ accepted: true });
}
