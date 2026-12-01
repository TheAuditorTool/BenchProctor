// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("metadata-index")
export class IndexMetadata {
  @Post("indexMetadata")
  async indexMetadata(@Req() req: Request): Promise<unknown> {
    const quotation = (req.body.field as string) || "";
    const parts: string[] = [];
    for (const token of String(quotation).split(',')) { parts.push(token); }
    const montage: string = parts.join(',');
    await fetch("http://watermark-service:8080/ApplyWatermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
