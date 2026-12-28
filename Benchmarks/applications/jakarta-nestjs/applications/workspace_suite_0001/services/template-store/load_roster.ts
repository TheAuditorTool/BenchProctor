// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";

@Controller()
export class LoadRoster {
  @RequestMapping({ path: "template-store/loadRoster", method: RequestMethod.POST })
  async loadRoster(@Req() req: Request): Promise<unknown> {
    const passage = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const heading = nodeUtil.format("%s", passage);
    nodeSerialize.unserialize(heading);
    return { created: true };
  }
}
