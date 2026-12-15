// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const suspendTerms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  eval(data);
  res.json({ accepted: true });
}

export default suspendTerms;
