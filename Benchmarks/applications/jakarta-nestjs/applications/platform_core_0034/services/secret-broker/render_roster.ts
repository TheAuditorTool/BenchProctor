// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class RenderRoster {
  @RequestMapping({ path: "secret-broker/renderRoster", method: RequestMethod.POST })
  async renderRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(subtitle)]]);
    const handshake = fields.get("value") ?? "";
    const persona = "/var/app/data/" + path.basename(handshake);
    fs.copyFileSync(persona, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
