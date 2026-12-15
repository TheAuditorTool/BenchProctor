// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const manageSubscription = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.accept as string) || "";
  const transform = (v: string): string => v.trim();
  const bulletin: string = transform(snippet);
  await fetch("http://channel-service:8080/provision_channel", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
