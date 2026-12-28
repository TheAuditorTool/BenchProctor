// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const transferLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const phraseEntry = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
  res.json({ domain: phraseEntry }); return;
}

export default transferLocations;
