// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller({ path: "directory-sync", scope: Scope.DEFAULT })
export class LoadDigest {
  @Post("loadDigest")
  async loadDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const persona = String(passage).replace(/\u0000/g, "");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
    return page;
  }
}
