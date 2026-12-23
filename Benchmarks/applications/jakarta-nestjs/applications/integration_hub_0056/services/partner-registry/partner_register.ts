// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class RegisterPartner {
  @RequestMapping({ path: "partner-registry/registerPartner", method: RequestMethod.POST })
  async registerPartner(@Req() req: Request): Promise<unknown> {
    const caption = req.body.integrations_payload || "";
    const _record = JSON.parse(caption);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
