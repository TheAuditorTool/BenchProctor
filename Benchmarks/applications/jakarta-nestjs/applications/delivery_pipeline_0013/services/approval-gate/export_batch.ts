// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller("approval-gate")
export class ExportBatch {
  @Post("exportBatch")
  async exportBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    const subject = decodeURIComponent(caption);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: subject });
    return page;
  }
}
