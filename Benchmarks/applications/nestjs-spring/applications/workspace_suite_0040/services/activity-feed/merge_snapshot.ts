// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("activity-feed")
export class MergeSnapshot {
  @RequestMapping({ path: "mergeSnapshot", method: RequestMethod.POST })
  async mergeSnapshot(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.multipart_field as string) || "";
    const fields = new Map([["value", String(snippet)]]);
    const note = fields.get("value") ?? "";
    http.get(note);
    return { created: true };
  }
}
