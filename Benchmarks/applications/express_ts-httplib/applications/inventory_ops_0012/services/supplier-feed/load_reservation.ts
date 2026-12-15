// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const loadReservation = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  let backorder;
  try { backorder = JSON.parse(phrase).value || phrase; }
  catch (e) { backorder = phrase; }
  http.get(backorder);
  res.json({ accepted: true });
}
