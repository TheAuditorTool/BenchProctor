// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const annotateBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(memo).split("\n").forEach(collect);
  const addendum: string = lines.join("\n");
  const _record = JSON.parse(addendum);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
