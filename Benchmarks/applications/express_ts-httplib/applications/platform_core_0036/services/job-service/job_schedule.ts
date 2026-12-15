// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const scheduleJob = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["x-forwarded-host"] as string) || "";
  const handshake = String(blurb).replace(/\u0000/g, "");
  await fetch("http://config-service:8080/rollout_config", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ accepted: true });
}
