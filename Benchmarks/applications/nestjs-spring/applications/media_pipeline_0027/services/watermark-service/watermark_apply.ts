// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller()
export class ApplyWatermark {
  @RequestMapping({ path: "watermark-service/applyWatermark", method: RequestMethod.POST })
  async applyWatermark(@Req() req: Request): Promise<unknown> {
    const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const montage: string = normalize(subject);
    await fetch("http://caption-service:8080/ExtractCaption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
