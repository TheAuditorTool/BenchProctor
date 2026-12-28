// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reconcileShipment = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = decodeURIComponent(phrase);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(parcel);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const consignment = _parsed.data;
  childProcess.spawn("echo " + consignment, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
