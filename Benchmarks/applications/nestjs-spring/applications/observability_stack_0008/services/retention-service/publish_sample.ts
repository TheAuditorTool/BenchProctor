// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("retention-service")
export class PublishSample {
  @Post("publishSample")
  async publishSample(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const gauge = decodeURIComponent(preface);
    const cohort = gauge.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + cohort + "</div>";
  }
}
