// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("revision-store")
export class CollectRoster {
  @RequestMapping({ path: "collectRoster", method: RequestMethod.POST })
  async collectRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const fields = new Map([["value", String(synopsis)]]);
    const byline = fields.get("value") ?? "";
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + byline);
    return { created: true };
  }
}
