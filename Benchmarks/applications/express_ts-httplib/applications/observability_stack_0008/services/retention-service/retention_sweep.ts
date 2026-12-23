// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sweepRetention = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["user-agent"] as string) || "";
  const text: string = String(preface);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const gauge: string = collected.join('');
  await fetch("http://log-shipper:8080/ship_log", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
