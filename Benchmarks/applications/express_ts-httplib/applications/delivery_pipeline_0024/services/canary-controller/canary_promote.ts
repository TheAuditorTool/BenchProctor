// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const promoteCanary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.query.id as string) || "";
  const payload = { raw: passage, get value() { return String(this.raw).normalize("NFC"); } };
  const heading = payload.value;
  await fetch("http://environment-registry:8080/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: heading})});
  res.json({ accepted: true });
}
