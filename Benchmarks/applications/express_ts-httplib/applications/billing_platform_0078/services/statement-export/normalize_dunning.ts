// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

export const normalizeDunning = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  let arrears;
  try { arrears = JSON.parse(passage).value || passage; }
  catch (e) { arrears = passage; }
  net.connect(80, new URL(String(arrears)).hostname);
  res.json({ accepted: true });
}
