// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as joi from "joi";

@Controller()
export class SummarizeReport {
  @RequestMapping({ path: "stock-ledger/summarizeReport", method: RequestMethod.POST })
  async summarizeReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const backorder = isoDompurify.sanitize(String(marked.parse(String(snippet))));
    return new StreamableFile(Buffer.from("<section>" + backorder + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
