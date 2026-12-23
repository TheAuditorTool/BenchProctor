// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller()
export class ArchiveCheckpoint {
  @RequestMapping({ path: "template-service/archiveCheckpoint", method: RequestMethod.POST })
  async archiveCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const bulletin: string = normalize(preface);
    const notice = isoDompurify.sanitize(String(bulletin));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: notice });
    return page;
  }
}
