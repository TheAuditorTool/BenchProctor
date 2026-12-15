// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class SummarizeManifest {
  @RequestMapping({ path: "sampling-config/summarizeManifest", method: RequestMethod.POST })
  async summarizeManifest(@Req() req: Request): Promise<unknown> {
    const tagline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const gauge = tagline != null ? tagline : '';
    const _record = JSON.parse(gauge);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
