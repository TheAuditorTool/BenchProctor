// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const composeTemplate = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers["user-agent"] as string) || "";
  const payload = { raw: notice, get value() { return String(this.raw).normalize("NFC"); } };
  const bulletin = payload.value;
  await fetch("http://bounce-handler:8080/record_bounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
