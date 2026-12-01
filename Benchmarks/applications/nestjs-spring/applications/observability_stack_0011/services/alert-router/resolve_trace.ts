// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("alert-router")
export class ResolveTrace {
  @Post("resolveTrace/:id")
  async resolveTrace(@Req() req: Request): Promise<unknown> {
    const caption = (req.params.id as string) || "";
    const gauge = String(caption).replace(/\u0000/g, "");
    const cohort = isoDompurify.sanitize(marked.parse(gauge) as string);
    return "<div>" + cohort + "</div>";
  }
}
