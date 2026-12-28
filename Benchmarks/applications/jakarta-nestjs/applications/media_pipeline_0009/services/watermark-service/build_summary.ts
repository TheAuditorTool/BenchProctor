// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class BuildSummary {
  @RequestMapping({ path: "watermark-service/buildSummary", method: RequestMethod.POST })
  async buildSummary(@Req() req: Request): Promise<unknown> {
    const tagline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const _record = JSON.parse(tagline);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
