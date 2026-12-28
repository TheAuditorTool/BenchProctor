// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const createGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const draftLot = String(req.query.zoom ?? "1");
  const part = parseFloat(String(draftLot));
  res.set("X-Zoom", String(part));
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const captionColumn = parseFloat(String(data));
  new Function("return (" + String(captionColumn) + ");")();
  res.json({ accepted: true });
}
