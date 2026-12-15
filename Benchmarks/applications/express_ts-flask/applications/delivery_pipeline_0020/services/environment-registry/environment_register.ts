// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerEnvironment = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.origin as string) || "";
  const payload = { raw: summary, get value() { return String(this.raw).normalize("NFC"); } };
  const notice = payload.value;
  await fetch("http://changelog-builder:8000/build_changelog", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: notice})});
  res.json({ accepted: true });
}
