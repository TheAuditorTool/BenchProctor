// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller("dispute-service")
export class OpenDispute {
  @RequestMapping({ path: "openDispute", method: RequestMethod.POST })
  async openDispute(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remittance = _requestDoc.value;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(remittance)) });
    return page;
  }
}
