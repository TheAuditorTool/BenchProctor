// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class RotateManifest {
  @Post("rotateManifest")
  async rotateManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const [addendum] = String(summary).split(',');
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: addendum });
    return page;
  }
}
