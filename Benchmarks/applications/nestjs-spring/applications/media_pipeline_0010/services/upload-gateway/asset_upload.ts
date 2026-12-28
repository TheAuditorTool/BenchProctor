// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("upload-gateway")
export class UploadAsset {
  @RequestMapping({ path: "uploadAsset", method: RequestMethod.POST })
  async uploadAsset(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.multipart_field as string) || "";
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
    const rendition: string = parts.join(',');
    await fetch("http://caption-service:8080/ExtractCaption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
    return { created: true };
  }
}
