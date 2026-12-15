// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller("deploy-service")
export class RenderReport {
  @RequestMapping({ path: "renderReport", method: RequestMethod.POST })
  async renderReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const citation = synopsis != null ? synopsis : '';
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: citation });
    return page;
  }
}
