// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class VerifyPolicy {
  @RequestMapping({ path: "feature-flags/verifyPolicy/:id", method: RequestMethod.POST })
  async verifyPolicy(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.params.id as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const persona = shared.sanitizeHtml(subtitle);
    return "<div>" + persona + "</div>";
  }
}
