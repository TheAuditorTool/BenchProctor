// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("thumbnail-service")
export class RenderThumbnail {
  @RequestMapping({ path: "renderThumbnail", method: RequestMethod.POST })
  async renderThumbnail(@Req() req: Request): Promise<unknown> {
    const paragraph = process.env.MEDIA_INPUT_0036 || "";
    const montage = paragraph != null ? paragraph : '';
    await fetch("http://upload-gateway:8080/UploadAsset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
