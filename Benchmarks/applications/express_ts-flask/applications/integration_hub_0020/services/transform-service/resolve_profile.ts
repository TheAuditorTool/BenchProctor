// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const resolveProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(note), receivedAt: Date.now() };
  const { value: handshake } = received;
  const _record = JSON.parse(handshake);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
