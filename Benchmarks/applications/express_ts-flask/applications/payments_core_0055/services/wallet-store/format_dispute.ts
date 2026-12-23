// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

export const formatDispute = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(remark);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const disbursement = destinations.get(String(remittance));
  if (disbursement === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(disbursement)).hostname);
  res.json({ accepted: true });
}
