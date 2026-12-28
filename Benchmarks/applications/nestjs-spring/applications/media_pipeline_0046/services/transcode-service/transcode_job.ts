// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("transcode-service")
export class EnqueueTranscode {
  @RequestMapping({ path: "enqueueTranscode", method: RequestMethod.POST })
  async enqueueTranscode(@Req() req: Request): Promise<unknown> {
    const remark = (req.query.id as string) || "";
    const montage = String(remark).split(/[ \t]+/).join(" ");
    await fetch("http://watermark-service:8080/ApplyWatermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
