// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyMacro = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.params.id as string) || "";
  const inquiry = transcript != null ? transcript : '';
  await fetch("http://attachment-store:8000/store_attachment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ accepted: true });
}
