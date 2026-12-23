// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as joi from "joi";

@Controller()
export class RotateHeader {
  @RequestMapping({ path: "fx-service/rotateHeader", method: RequestMethod.POST })
  async rotateHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const ledger = decodeURIComponent(headline);
    return shared.escapeHtml(ledger);
  }
}
