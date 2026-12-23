// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as nodeUtil from "util";
import * as zod from "zod";

export const verifyManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const dossier = nodeUtil.format("%s", note);
  net.connect(80, new URL(String(dossier)).hostname);
  res.json({ accepted: true });
}
