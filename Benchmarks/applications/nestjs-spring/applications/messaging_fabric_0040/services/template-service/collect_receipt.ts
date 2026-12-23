// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class CollectReceipt {
  @RequestMapping({ path: "template-service/collectReceipt", method: RequestMethod.POST })
  async collectReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const bulletin = `${preface}`;
    childProcess.exec("echo " + bulletin, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
