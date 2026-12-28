// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class CollectLedger {
  @RequestMapping({ path: "stock-ledger/collectLedger", method: RequestMethod.POST })
  async collectLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const restock = `${remark}`;
    childProcess.execSync("echo " + restock);
    return { created: true };
  }
}
