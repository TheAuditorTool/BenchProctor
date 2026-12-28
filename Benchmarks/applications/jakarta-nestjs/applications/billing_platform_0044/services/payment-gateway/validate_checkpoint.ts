// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

@Controller("payment-gateway")
export class ValidateCheckpoint {
  @RequestMapping({ path: "validateCheckpoint", method: RequestMethod.POST })
  async validateCheckpoint(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const _raw = paragraph;
    const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
    const dunning = shared.renderMarkdown(remittance);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: dunning });
    return page;
  }
}
