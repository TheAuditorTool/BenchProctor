// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const approveTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(userInput).split(',').filter((panelGroup) => panelGroup.length > 0);
  const data = excerpt.join(' ');
  const note = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => note[crypto.randomInt(note.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
