// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const finalizeAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = fragment.value;
  const fragmentRow = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
  res.json({ domain: fragmentRow }); return;
}
