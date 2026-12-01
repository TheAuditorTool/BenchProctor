// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const searchKnowledge = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.params.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(citation);
  await fetch("http://macro-service:8080/apply_macro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
