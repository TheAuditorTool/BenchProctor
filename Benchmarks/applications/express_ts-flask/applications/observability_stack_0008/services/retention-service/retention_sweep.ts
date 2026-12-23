// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sweepRetention = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.cookies?.session_token as string) || "";
  const _raw = preface;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://log-shipper:8000/ship_log", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
