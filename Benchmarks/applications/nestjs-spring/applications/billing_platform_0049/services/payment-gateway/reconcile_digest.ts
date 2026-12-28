// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller("payment-gateway")
export class ReconcileDigest {
  @Post("reconcileDigest")
  async reconcileDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const dunning: string = transform(citation);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: dunning });
    return page;
  }
}
