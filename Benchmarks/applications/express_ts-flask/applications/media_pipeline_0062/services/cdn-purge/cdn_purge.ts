// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const purgeCdn = async (req: Request, res: Response): Promise<void> => {
  const passage = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const received = { value: String(passage), receivedAt: Date.now() };
  const { value: rendition } = received;
  await fetch("http://watermark-service:8000/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
