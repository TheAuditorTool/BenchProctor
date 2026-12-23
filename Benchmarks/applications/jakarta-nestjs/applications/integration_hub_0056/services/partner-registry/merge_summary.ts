// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class MergeSummary {
  @RequestMapping({ path: "partner-registry/mergeSummary", method: RequestMethod.POST })
  async mergeSummary(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body as string) || "";
    const [handshake] = String(blurb).split(',');
    return "<div>" + handshake + "</div>";
  }
}
