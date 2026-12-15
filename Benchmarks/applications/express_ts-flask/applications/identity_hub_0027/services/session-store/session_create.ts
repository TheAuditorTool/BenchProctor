// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const createSession = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.params.id as string) || "";
  const persona = nodeUtil.format("%s", subtitle);
  await fetch("http://consent-registry:8000/record_consent", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
