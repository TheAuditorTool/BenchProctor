// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class CollectDigest {
  @RequestMapping({ path: "carrier-gateway/collectDigest", method: RequestMethod.POST })
  async collectDigest(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers.referer as string) || "";
    const consignment = String(excerpt).split(/[ \t]+/).join(" ");
    return new StreamableFile(Buffer.from("<section>" + consignment + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
