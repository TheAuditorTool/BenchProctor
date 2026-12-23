// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const summarizeDepartments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const panel = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(panel);
  const userInput = panel.value;
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
