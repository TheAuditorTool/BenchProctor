// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller("customs-service")
export class DeclareCustoms {
  @RequestMapping({ path: "declareCustoms", method: RequestMethod.POST })
  async declareCustoms(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: heading });
    return page;
  }
}
