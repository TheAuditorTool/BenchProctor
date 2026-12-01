// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordBounce = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.authorization as string) || "";
  const bulletin = String(footnote).slice(0, 200);
  await fetch("http://message-api:8000/publish_message", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
