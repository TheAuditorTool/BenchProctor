// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const validateSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(summary), receivedAt: Date.now() };
  const { value: restock } = received;
  fs.createReadStream("/var/app/data/" + restock).on("error", () => res.status(404).end()).pipe(res); return;
}
