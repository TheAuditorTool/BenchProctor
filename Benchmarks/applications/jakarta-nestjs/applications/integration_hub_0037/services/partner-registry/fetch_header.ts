// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

@Controller()
export class FetchHeader {
  @RequestMapping({ path: "partner-registry/fetchHeader", method: RequestMethod.POST })
  async fetchHeader(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-forwarded-for"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const handshake = String(heading).split(/[ \t]+/).join(" ");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: handshake });
    return page;
  }
}
