// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RenderThumbnail {
  @RequestMapping({ path: "thumbnail-service/renderThumbnail", method: RequestMethod.POST })
  async renderThumbnail(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.field as string) || "";
    const transform = (v: string): string => v.trim();
    const montage: string = transform(snippet);
    await fetch("http://metadata-index:8080/IndexMetadata", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
