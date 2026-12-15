// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller("share-service")
export class GrantShare {
  @RequestMapping({ path: "grantShare", method: RequestMethod.POST })
  async grantShare(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.workspace_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: subject });
    return page;
  }
}
