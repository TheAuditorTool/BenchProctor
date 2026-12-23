// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("wallet-store")
export class FetchPayout {
  @Post("fetchPayout/:id")
  async fetchPayout(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = remark != null ? remark : '';
    childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
    return { created: true };
  }
}
