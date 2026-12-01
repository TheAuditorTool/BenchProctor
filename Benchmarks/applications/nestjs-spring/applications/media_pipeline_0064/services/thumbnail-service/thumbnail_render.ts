// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("thumbnail-service")
export class RenderThumbnail {
  @Post("renderThumbnail")
  async renderThumbnail(@Req() req: Request): Promise<unknown> {
    const caption = ((req as any).files?.[0]?.originalname as string) || "";
    const parts: string[] = [];
    for (const token of String(caption).split(',')) { parts.push(token); }
    const montage: string = parts.join(',');
    await fetch("http://upload-gateway:8080/UploadAsset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
