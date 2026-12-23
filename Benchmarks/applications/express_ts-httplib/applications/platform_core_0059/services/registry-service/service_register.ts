// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerService = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(summary);
  await fetch("http://secret-broker:8080/fetch_secret", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ accepted: true });
}
