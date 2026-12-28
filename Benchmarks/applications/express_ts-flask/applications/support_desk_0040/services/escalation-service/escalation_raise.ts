// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const raiseEscalation = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers["x-forwarded-for"] as string) || "";
  const chunks: string[] = [];
  chunks.push(String(wording));
  const grievance = chunks.join("");
  await fetch("http://knowledge-index:8000/search_knowledge", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
