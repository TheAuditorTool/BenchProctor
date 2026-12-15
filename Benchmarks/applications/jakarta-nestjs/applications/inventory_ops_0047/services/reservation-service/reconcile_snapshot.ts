// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class ReconcileSnapshot {
  @RequestMapping({ path: "reservation-service/reconcileSnapshot", method: RequestMethod.POST })
  async reconcileSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const restock = String(blurb).split(/[ \t]+/).join(" ");
    return new StreamableFile(Buffer.from("<section>" + restock + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
