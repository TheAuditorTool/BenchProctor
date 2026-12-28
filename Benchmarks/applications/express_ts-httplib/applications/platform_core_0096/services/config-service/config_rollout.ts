// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rolloutConfig = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(phrase);
  await fetch("http://quota-service:8080/enforce_quota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ accepted: true });
}
