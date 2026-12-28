// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("reconcile-service")
export class RunReconciliation {
  @RequestMapping({ path: "runReconciliation", method: RequestMethod.POST })
  async runReconciliation(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remittance = _requestDoc.value;
    childProcess.execSync("echo " + remittance);
    return { created: true };
  }
}
