// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class ExportReport {
  @RequestMapping({ path: "reservation-service/exportReport", method: RequestMethod.POST })
  async exportReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    let restock;
    try { restock = JSON.parse(blurb).value || blurb; }
    catch (e) { restock = blurb; }
    const _record = JSON.parse(restock);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
