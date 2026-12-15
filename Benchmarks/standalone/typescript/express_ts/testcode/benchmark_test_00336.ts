// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Ajv from "ajv";

const finalizeSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(shared.renderMarkdown(caption)); return; }
  const data = decodeURIComponent(userInput);
  res.send("<div>" + data + "</div>");
}

export default finalizeSubscriptions;
