// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class SyncWarehouse {
  @RequestMapping({ path: "warehouse-sync/syncWarehouse", method: RequestMethod.POST })
  async syncWarehouse(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.inventory_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const quotation = _boundInput.success ? _boundInput.data : requestValue;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + quotation], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
