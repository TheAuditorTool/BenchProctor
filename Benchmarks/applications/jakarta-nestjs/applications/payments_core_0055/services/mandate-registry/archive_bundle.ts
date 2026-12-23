// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("mandate-registry")
export class ArchiveBundle {
  @RequestMapping({ path: "archiveBundle", method: RequestMethod.POST })
  async archiveBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(remark).split("\n").forEach(collect);
    const remittance: string = lines.join("\n");
    if (!/^[a-zA-Z0-9_.%]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + remittance, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
