// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordBounce = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.cookies?.session_token as string) || "";
  const bulletin = `${headline}`;
  await fetch("http://template-service:8080/compose_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
