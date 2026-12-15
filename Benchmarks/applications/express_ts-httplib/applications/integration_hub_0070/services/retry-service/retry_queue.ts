// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const queueRetry = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body?.field as string) || "";
  await fetch("http://bridge-service:8080/bridge_queue", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: headline})});
  res.json({ accepted: true });
}
