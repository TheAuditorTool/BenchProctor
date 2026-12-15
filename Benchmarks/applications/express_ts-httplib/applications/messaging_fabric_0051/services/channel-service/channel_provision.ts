// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const provisionChannel = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["user-agent"] as string) || "";
  const bulletin = caption != null ? caption : '';
  await fetch("http://bounce-handler:8080/record_bounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
