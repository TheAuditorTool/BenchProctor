// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller("manifest-builder")
export class ReconcileManifest {
  @RequestMapping({ path: "reconcileManifest", method: RequestMethod.POST })
  async reconcileManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const transform = (v: string): string => v.trim();
    const parcel: string = transform(phrase);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(parcel)) });
    return page;
  }
}
