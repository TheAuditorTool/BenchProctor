// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerPartner = async (req: Request, res: Response): Promise<void> => {
  const wording = process.env.INTEGRATIONS_INPUT_0053 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(wording);
  await fetch("http://connector-api:8000/invoke_connector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
