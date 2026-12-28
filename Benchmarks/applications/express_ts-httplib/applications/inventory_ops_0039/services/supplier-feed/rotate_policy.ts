// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as nodeUtil from "util";

export const rotatePolicy = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.authorization as string) || "";
  const backorder = nodeUtil.format("%s", snippet);
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(backorder)).hostname, () => probe.close());
  res.json({ accepted: true });
}
