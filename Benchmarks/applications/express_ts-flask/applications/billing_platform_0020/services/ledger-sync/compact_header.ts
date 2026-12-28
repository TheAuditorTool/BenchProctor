// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";

export const compactHeader = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.authorization as string) || "";
  const received = { value: String(phrase), receivedAt: Date.now() };
  const { value: remittance } = received;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(remittance)).hostname, () => probe.close());
  res.json({ accepted: true });
}
