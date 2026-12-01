// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyMacro = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.query.id as string) || "";
  const _raw = transcript;
  const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://attachment-store:8080/store_attachment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ accepted: true });
}
