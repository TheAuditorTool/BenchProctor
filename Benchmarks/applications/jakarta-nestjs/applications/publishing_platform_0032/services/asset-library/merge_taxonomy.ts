// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("asset-library")
export class MergeTaxonomy {
  @Post("mergeTaxonomy")
  async mergeTaxonomy(@Req() req: Request): Promise<unknown> {
    const subject = (req.headers.authorization as string) || "";
    const parts: string[] = [];
    for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
    const byline: string = parts.join(',');
    const addendum = "/var/app/data/" + path.basename(byline);
    fs.copyFileSync(addendum, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
