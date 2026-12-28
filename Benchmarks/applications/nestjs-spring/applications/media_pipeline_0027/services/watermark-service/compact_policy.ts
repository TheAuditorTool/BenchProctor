// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller()
export class CompactPolicy {
  @RequestMapping({ path: "watermark-service/compactPolicy", method: RequestMethod.POST })
  async compactPolicy(@Req() req: Request): Promise<unknown> {
    const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(subject);
    const montage: string = _carrier.value;
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    http.get(rendition);
    return { created: true };
  }
}
