// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enforceQuota = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.origin as string) || "";
  const _input = String(passage);
  let persona;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': persona = _input.normalize('NFC'); break;
    default: persona = _input; break;
  }
  await fetch("http://job-service:8000/schedule_job", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
