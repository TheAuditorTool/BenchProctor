// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderPreview = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-custom-header"] as string) || "";
  const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
  const byline = payload.value;
  await fetch("http://revision-store:8080/save_revision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
