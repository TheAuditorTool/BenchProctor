// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller()
export class ExportFulfillment {
  @RequestMapping({ path: "fulfillment-service/exportFulfillment", method: RequestMethod.POST })
  async exportFulfillment(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(snippet)) });
    return page;
  }
}
