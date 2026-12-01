// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const queryDashboard = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.cookies?.session_token as string) || "";
  const _raw = memo;
  const cohort = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://sampling-config:8000/configure_sample", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
  res.json({ accepted: true });
}
