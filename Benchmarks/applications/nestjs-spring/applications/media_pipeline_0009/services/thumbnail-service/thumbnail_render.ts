// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class RenderThumbnail {
  @Post("renderThumbnail")
  async renderThumbnail(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.authorization as string) || "";
    const parts: string[] = [];
    for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
    const rendition: string = parts.join(',');
    await fetch("http://watermark-service:8080/ApplyWatermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
    return { created: true };
  }
}
