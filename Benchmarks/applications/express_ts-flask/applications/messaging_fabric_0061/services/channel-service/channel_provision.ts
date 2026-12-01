// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const provisionChannel = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers["user-agent"] as string) || "";
  await fetch("http://template-service:8000/compose_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: footnote})});
  res.json({ accepted: true });
}
