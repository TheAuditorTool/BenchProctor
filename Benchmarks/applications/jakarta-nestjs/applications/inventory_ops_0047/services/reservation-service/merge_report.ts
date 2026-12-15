// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class MergeReport {
  @RequestMapping({ path: "reservation-service/mergeReport/:id", method: RequestMethod.POST })
  async mergeReport(@Req() req: Request): Promise<unknown> {
    const blurb = (req.params.id as string) || "";
    const restock = blurb != null ? blurb : '';
    return shared.escapeHtml(restock);
  }
}
