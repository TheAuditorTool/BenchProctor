// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class RotateReport {
  @Post("rotateReport")
  async rotateReport(@Req() req: Request): Promise<unknown> {
    const summary = (req.body as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const [notice] = String(summary).split(',');
    const wording = isoDompurify.sanitize(String(marked.parse(String(notice))));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: wording });
    return page;
  }
}
