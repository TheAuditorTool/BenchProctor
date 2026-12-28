// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("watermark-service")
export class RotateBundle {
  @RequestMapping({ path: "rotateBundle", method: RequestMethod.POST })
  async rotateBundle(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["x-custom-header"] as string) || "";
    const _input = String(passage);
    let rendition;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': rendition = _input.normalize('NFC'); break;
      default: rendition = _input; break;
    }
    const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
    await fetch(String(montage), { redirect: "manual" });
    return { created: true };
  }
}
