// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ApplyWatermark {
  @RequestMapping({ path: "watermark-service/applyWatermark", method: RequestMethod.POST })
  async applyWatermark(@Req() req: Request): Promise<unknown> {
    const memo = (req.query.id as string) || "";
    const rendition = decodeURIComponent(memo);
    await fetch("http://thumbnail-service:8080/RenderThumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
    return { created: true };
  }
}
