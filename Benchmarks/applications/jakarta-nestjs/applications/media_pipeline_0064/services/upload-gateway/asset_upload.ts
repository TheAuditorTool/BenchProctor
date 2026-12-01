// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("upload-gateway")
export class UploadAsset {
  @Post("uploadAsset")
  async uploadAsset(@Req() req: Request): Promise<unknown> {
    const snippet = req.body.media_payload || "";
    return "<div>" + snippet + "</div>";
  }
}
