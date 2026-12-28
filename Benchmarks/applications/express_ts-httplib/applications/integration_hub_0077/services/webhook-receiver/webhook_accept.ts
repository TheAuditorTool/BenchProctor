// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const acceptWebhook = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.query.id as string) || "";
  const handshake = [String(excerpt), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://bridge-service:8080/bridge_queue", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
