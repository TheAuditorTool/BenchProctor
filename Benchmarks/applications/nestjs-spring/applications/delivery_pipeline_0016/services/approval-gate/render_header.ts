// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class RenderHeader {
  @Post("renderHeader")
  async renderHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const summary = String(synopsis).split(/[ \t]+/).join(" ");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: summary });
    return page;
  }
}
