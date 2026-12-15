// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";

export const exportLedger = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body.field as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(footnote) });
  const remittance = options.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const arrears = destinations.get(String(remittance));
  if (arrears === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(arrears)).hostname, () => probe.close());
  res.json({ accepted: true });
}
