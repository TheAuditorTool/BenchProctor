// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const bridgeQueue = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.query.id as string) || "";
  const handshake = decodeURIComponent(passage);
  await fetch("http://webhook-receiver:8080/accept_webhook", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
