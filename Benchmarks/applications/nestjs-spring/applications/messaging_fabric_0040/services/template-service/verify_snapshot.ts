// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller()
export class VerifySnapshot {
  @RequestMapping({ path: "template-service/verifySnapshot", method: RequestMethod.POST })
  async verifySnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const bulletin = `${preface}`;
    const notice = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
    http.get(notice);
    return { created: true };
  }
}
