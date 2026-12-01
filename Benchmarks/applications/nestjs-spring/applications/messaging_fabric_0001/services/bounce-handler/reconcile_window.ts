// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";

@Controller("bounce-handler")
export class ReconcileWindow {
  @Post("reconcileWindow")
  async reconcileWindow(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers["x-custom-header"] as string) || "";
    const bulletin = nodeUtil.format("%s", footnote);
    const _clean = isoDompurify.sanitize(bulletin);
    const paragraph = _clean;
    return "<div>" + paragraph + "</div>";
  }
}
