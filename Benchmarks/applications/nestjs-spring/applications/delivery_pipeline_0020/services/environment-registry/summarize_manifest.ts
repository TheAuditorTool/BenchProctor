// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class SummarizeManifest {
  @Post("summarizeManifest")
  async summarizeManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const summary = _boundInput.success ? _boundInput.data : requestValue;
    const notice = `${summary}`;
    if (!/^(asc|desc|name|created)$/.test(String(notice))) { throw new BadRequestException({error:"invalid"}); }
    const wording = notice;
    return "<div>" + wording + "</div>";
  }
}
