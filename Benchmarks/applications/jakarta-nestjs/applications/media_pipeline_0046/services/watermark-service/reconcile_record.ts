// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller()
export class ReconcileRecord {
  @Post()
  async reconcileRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const montage = String(remark).split(/[ \t]+/).join(" ");
    const rendition = isoDompurify.sanitize(String(montage));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: rendition });
    return page;
  }
}
