// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const fetchSecret = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-custom-header"] as string) || "";
  const fields = new Map([["value", String(subtitle)]]);
  const handshake = fields.get("value") ?? "";
  await fetch("http://config-service:8080/rollout_config", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ accepted: true });
}
