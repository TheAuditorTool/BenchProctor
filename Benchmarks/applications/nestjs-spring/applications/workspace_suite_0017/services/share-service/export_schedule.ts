// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller()
export class ExportSchedule {
  @RequestMapping({ path: "share-service/exportSchedule", method: RequestMethod.POST })
  async exportSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const footnote = decodeURIComponent(phrase);
    const memo = shared.renderMarkdown(footnote);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: memo });
    return page;
  }
}
