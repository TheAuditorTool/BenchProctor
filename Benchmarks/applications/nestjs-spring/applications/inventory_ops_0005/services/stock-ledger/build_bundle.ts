// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class BuildBundle {
  @RequestMapping({ path: "stock-ledger/buildBundle", method: RequestMethod.POST })
  async buildBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(remark).split("\n").forEach(collect);
    const restock: string = lines.join("\n");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(restock));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const backorder = _parsed.data;
    childProcess.exec("echo " + backorder, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
