// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const publishSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const grievance = String(heading).split(/[ \t]+/).join(" ");
  const _record = JSON.parse(grievance);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
