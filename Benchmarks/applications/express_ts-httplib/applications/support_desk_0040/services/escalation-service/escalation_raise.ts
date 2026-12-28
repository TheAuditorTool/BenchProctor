// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const raiseEscalation = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers["user-agent"] as string) || "";
  const payload = { raw: wording, get value() { return String(this.raw).normalize("NFC"); } };
  const grievance = payload.value;
  await fetch("http://knowledge-index:8080/search_knowledge", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
