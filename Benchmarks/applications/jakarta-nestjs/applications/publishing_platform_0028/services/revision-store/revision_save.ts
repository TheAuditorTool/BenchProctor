// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SaveRevision {
  @RequestMapping({ path: "revision-store/saveRevision", method: RequestMethod.POST })
  async saveRevision(@Req() req: Request): Promise<unknown> {
    const summary = req.body.publishing_payload || "";
    return "<div>" + summary + "</div>";
  }
}
