// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "support-api", scope: Scope.DEFAULT })
export class ReconcileManifest {
  @Post("reconcileManifest")
  async reconcileManifest(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-forwarded-for"] as string) || "";
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(tagline);
    const grievance = inquiry.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(grievance)) });
    return page;
  }
}
