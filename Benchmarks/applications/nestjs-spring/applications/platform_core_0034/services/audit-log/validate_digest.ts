// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("audit-log")
export class ValidateDigest {
  @RequestMapping({ path: "validateDigest", method: RequestMethod.POST })
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const subtitle = process.env.PLATFORM_INPUT_0034 || "";
    const handshake = String(subtitle).split(/[ \t]+/).join(" ");
    nodeSerialize.unserialize(handshake);
    return { created: true };
  }
}
