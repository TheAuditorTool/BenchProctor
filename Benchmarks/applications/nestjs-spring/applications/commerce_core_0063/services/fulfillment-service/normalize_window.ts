// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class NormalizeWindow {
  @RequestMapping({ path: "fulfillment-service/normalizeWindow", method: RequestMethod.POST })
  async normalizeWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    let voucher;
    try { voucher = JSON.parse(snippet).value || snippet; }
    catch (e) { voucher = snippet; }
    const resolved = path.resolve("/var/app/data", voucher);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const backorder = resolved;
    fs.unlinkSync(backorder);
    return { created: true };
  }
}
