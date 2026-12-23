// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateFlag = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["user-agent"] as string) || "";
  const handshake = [String(blurb), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://quota-service:8080/enforce_quota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ accepted: true });
}
