// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("device-trust")
export class FormatReport {
  @RequestMapping({ path: "formatReport", method: RequestMethod.POST })
  async formatReport(@Req() req: Request): Promise<unknown> {
    const tagline = (req.cookies?.session_token as string) || "";
    const persona = String(tagline).split(/[ \t]+/).join(" ");
    const _record = JSON.parse(persona);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
