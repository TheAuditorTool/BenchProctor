// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

@Controller("secret-broker")
export class EnrichDigest {
  @RequestMapping({ path: "enrichDigest", method: RequestMethod.POST })
  async enrichDigest(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.referer as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const persona = decodeURIComponent(transcript);
    const handshake = shared.renderMarkdown(persona);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: handshake });
    return page;
  }
}
