// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const reconcileSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const text = zod.z.string().safeParse(requestValue);
  const userInput = text.success ? text.data : requestValue;
  const cardLeaf: string[] = [];
  cardLeaf.push(String(userInput));
  const data = cardLeaf.join("");
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

export default reconcileSuppliers;
