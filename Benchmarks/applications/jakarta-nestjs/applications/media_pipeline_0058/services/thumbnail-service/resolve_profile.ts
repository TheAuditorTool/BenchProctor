// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller()
export class ResolveProfile {
  @RequestMapping({ path: "thumbnail-service/resolveProfile", method: RequestMethod.POST })
  async resolveProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const rendition = memo != null ? memo : '';
    const montage = shared.renderMarkdown(rendition);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: montage });
    return page;
  }
}
