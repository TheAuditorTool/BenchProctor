// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishMessage = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body.field as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(caption);
  const bulletin: string = readInput();
  await fetch("http://digest-service:8000/roll_digest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
