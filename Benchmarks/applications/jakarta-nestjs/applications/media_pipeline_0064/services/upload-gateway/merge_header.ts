// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("upload-gateway")
export class MergeHeader {
  @Post("mergeHeader/:id")
  async mergeHeader(@Req() req: Request): Promise<unknown> {
    const caption = (req.params.id as string) || "";
    const montage = caption != null ? caption : '';
    if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    childProcess.exec("echo " + rendition, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
