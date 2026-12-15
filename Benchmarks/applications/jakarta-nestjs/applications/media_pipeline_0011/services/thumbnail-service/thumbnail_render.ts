// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller()
export class RenderThumbnail {
  @RequestMapping({ path: "thumbnail-service/renderThumbnail", method: RequestMethod.POST })
  async renderThumbnail(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.media_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const quotation = _requestDoc.value;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(quotation)) });
    return page;
  }
}
