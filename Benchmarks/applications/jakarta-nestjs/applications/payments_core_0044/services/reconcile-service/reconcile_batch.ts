// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("reconcile-service")
export class RunReconciliation {
  @Post("runReconciliation")
  async runReconciliation(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remittance = _boundInput.success ? _boundInput.data : requestValue;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + remittance);
    return { created: true };
  }
}
