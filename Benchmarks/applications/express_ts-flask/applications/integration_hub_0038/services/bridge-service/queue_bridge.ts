// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const bridgeQueue = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(passage);
  const handshake: string = readInput();
  await fetch("http://webhook-receiver:8000/accept_webhook", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
