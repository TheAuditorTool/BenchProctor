// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyWatermark = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers["user-agent"] as string) || "";
  const _input = String(subject);
  let montage;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': montage = _input.normalize('NFC'); break;
    default: montage = _input; break;
  }
  await fetch("http://caption-service:8080/extract_caption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
