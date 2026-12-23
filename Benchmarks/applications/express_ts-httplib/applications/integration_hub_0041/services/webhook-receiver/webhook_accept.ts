// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const acceptWebhook = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["x-custom-header"] as string) || "";
  const payload = { raw: synopsis, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  await fetch("http://connector-api:8080/invoke_connector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
