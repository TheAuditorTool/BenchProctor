// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reassignSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(req.query.zoom ?? "1");
  const fragmentEntry = parseFloat(String(item));
  res.set("X-Zoom", String(fragmentEntry));
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}
