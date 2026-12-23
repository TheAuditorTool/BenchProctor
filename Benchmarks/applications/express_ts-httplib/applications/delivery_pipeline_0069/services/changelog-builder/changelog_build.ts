// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildChangelog = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.field as string) || "";
  const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
  const note = payload.value;
  await fetch("http://environment-registry:8080/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: note})});
  res.json({ accepted: true });
}
