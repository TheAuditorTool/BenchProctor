// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const pruneDelivery = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body.payload as string) || "";
  const bulletin = String(memo).slice(0, 200);
  net.connect(80, new URL(String(bulletin)).hostname);
  res.json({ accepted: true });
}
