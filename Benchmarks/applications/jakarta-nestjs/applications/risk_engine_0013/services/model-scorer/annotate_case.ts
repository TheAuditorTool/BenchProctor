// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("model-scorer")
export class AnnotateCase {
  @Post("annotateCase")
  async annotateCase(@Req() req: Request): Promise<unknown> {
    const headline = (req.cookies?.session_token as string) || "";
    const parts: string[] = [];
    for (const token of String(headline).split(',')) { parts.push(token); }
    const verdict: string = parts.join(',');
    const _clean = isoDompurify.sanitize(verdict);
    const grievance = _clean;
    return "<div>" + grievance + "</div>";
  }
}
