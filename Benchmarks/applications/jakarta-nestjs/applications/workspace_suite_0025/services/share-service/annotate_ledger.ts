// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("share-service")
export class AnnotateLedger {
  @RequestMapping({ path: "annotateLedger", method: RequestMethod.POST })
  async annotateLedger(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.body as string) || "";
    const summary = [String(excerpt), ""].filter((item) => item.length > 0)[0] ?? "";
    const _record = JSON.parse(summary);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
