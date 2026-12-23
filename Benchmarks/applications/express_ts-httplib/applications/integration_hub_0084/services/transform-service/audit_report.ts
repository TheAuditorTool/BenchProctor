// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";

export const auditReport = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-forwarded-host"] as string) || "";
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(remark)).hostname, () => probe.close());
  res.json({ accepted: true });
}
