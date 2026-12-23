// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller()
export class ExportConfig {
  @Post()
  async exportConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const addendum = Buffer.from(summary, "hex").toString();
    const byline = shared.renderMarkdown(addendum);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: byline });
    return page;
  }
}
