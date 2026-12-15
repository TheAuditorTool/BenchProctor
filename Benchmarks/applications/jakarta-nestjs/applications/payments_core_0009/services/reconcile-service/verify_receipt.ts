// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class VerifyReceipt {
  @RequestMapping({ path: "reconcile-service/verifyReceipt", method: RequestMethod.POST })
  async verifyReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const [ledger] = String(headline).split(',');
    if (!["ls", "cat", "date", "whoami"].includes(ledger)) { throw new ForbiddenException({error:'forbidden'}); }
    const remittance = ledger;
    childProcess.exec("echo " + remittance, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
