// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const scheduleChannels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const note = String(userInput).split(',').filter((sectionLot) => sectionLot.length > 0);
  const data = note.join(' ');
  const record = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => record[Math.floor(Math.random() * record.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
