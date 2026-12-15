// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class ValidateManifest {
  @RequestMapping({ path: "cart-service/validateManifest", method: RequestMethod.POST })
  async validateManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const [backorder] = String(heading).split(',');
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + backorder);
    return { created: true };
  }
}
