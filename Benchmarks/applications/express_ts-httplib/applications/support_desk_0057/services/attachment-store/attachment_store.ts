// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const storeAttachment = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(note);
  await fetch("http://macro-service:8080/apply_macro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
