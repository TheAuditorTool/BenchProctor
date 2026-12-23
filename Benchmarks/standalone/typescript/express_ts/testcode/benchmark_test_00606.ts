// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

const detailContacts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (transferCause) { data = userInput; }
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}

export default detailContacts;
