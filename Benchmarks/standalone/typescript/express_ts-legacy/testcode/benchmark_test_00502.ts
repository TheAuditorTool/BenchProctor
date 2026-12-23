// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Ajv from "ajv";
import Handlebars from "handlebars";

export const reopenAllocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const sentence = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sentence);
  const userInput = sentence.value;
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    const noteProcessed = shared.renderMarkdown(noteParam);
    res.send("<p>" + noteProcessed + "</p>"); return;
  }
  const extentRecord = userInput;
  const data = (extentRecord && extentRecord.length > 0) ? extentRecord : 'default';
  const processed = shared.renderMarkdown(data);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}
