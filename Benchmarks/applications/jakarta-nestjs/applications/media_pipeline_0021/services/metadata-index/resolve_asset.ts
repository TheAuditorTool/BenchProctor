// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("metadata-index")
export class ResolveAsset {
  @Post("resolveAsset")
  async resolveAsset(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.referer as string) || "";
    const montage = decodeURIComponent(citation);
    return "<div>" + montage + "</div>";
  }
}
