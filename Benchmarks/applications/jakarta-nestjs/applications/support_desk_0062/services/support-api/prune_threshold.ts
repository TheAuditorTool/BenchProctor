// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("support-api")
export class PruneThreshold {
  @Post("pruneThreshold")
  async pruneThreshold(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers["x-forwarded-for"] as string) || "";
    const grievance = isoDompurify.sanitize(marked.parse(blurb) as string);
    return "<div>" + grievance + "</div>";
  }
}
