// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class RenderPreview {
  @Post("renderPreview")
  async renderPreview(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
    const addendum: string = parts.join(',');
    await fetch("http://editorial-workflow:8080/ReviewEditorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
    return { created: true };
  }
}
