// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class CollectReceipt {
  @RequestMapping({ path: "fx-service/collectReceipt", method: RequestMethod.POST })
  async collectReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const ledger = decodeURIComponent(headline);
    childProcess.execFile("ls", ["-l", "--", String(ledger)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
