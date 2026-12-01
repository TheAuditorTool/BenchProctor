// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const auditSummary = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(remark);
  net.connect(80, new URL(String(remittance)).hostname);
  res.json({ accepted: true });
}
