// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("rate-shopper")
export class PruneDigest {
  @RequestMapping({ path: "pruneDigest", method: RequestMethod.POST })
  async pruneDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const consignment: string = normalize(blurb);
    childProcess.execSync("echo " + consignment);
    return { created: true };
  }
}
