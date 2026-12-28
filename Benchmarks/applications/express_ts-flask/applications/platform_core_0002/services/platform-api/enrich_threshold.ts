// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const enrichThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const subject = joi.string().validate(requestValue).value;
  const persona = (/^([\s\S]*)$/.exec(String(subject)) as RegExpExecArray)[1];
  const _record = JSON.parse(persona);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
