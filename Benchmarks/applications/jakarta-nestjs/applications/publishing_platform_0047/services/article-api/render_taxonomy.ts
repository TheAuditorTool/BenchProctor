// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class RenderTaxonomy {
  @RequestMapping({ path: "article-api/renderTaxonomy", method: RequestMethod.POST })
  async renderTaxonomy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const byline: string = transform(synopsis);
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + byline);
    return { created: true };
  }
}
