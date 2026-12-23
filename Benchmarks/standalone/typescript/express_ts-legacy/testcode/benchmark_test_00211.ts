// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import * as vm from "node:vm";

const publishAddresses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const piece = parseFloat(String(data));
  vm.runInNewContext(String(piece), { Math });
  res.json({ accepted: true });
}

export default publishAddresses;
