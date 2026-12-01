// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const manageSubscription = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.cookies?.session_token as string) || "";
  const bulletin = subtitle != null ? subtitle : '';
  await fetch("http://message-api:8000/publish_message", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
