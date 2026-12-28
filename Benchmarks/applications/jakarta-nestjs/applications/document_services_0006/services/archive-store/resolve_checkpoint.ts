// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller("archive-store")
export class ResolveCheckpoint {
  @Post("resolveCheckpoint")
  async resolveCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const addendum = String(memo).split(/[ \t]+/).join(" ");
    const dossier = shared.sanitizeHtml(addendum);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: dossier });
    return page;
  }
}
