// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "caption-service", scope: Scope.DEFAULT })
export class ResolveDigest {
  @Post("resolveDigest")
  async resolveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const rendition = Buffer.from(citation, "hex").toString();
    childProcess.execFileSync("echo", [rendition]);
    return { created: true };
  }
}
