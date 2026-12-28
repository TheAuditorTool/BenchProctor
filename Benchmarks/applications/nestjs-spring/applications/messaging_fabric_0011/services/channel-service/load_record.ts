// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class LoadRecord {
  @Post("loadRecord")
  async loadRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const tokens = String(headline).split(',').filter((t) => t.length > 0);
    const bulletin = tokens.join(' ');
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: bulletin });
    return page;
  }
}
