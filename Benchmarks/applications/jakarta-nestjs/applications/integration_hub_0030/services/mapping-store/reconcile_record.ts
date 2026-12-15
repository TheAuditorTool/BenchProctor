// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("mapping-store")
export class ReconcileRecord {
  @RequestMapping({ path: "reconcileRecord", method: RequestMethod.POST })
  async reconcileRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const handshake = nodeUtil.format("%s", phrase);
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(handshake) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
