// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("dunning-service")
export class RotateManifest {
  @RequestMapping({ path: "rotateManifest", method: RequestMethod.POST })
  async rotateManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const dunning = Buffer.from(citation, "base64").toString();
    if (!/^[a-zA-Z0-9_.%]+$/.test(dunning)) { throw new BadRequestException({error:"invalid"}); }
    const remittance = dunning;
    childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
    return { created: true };
  }
}
