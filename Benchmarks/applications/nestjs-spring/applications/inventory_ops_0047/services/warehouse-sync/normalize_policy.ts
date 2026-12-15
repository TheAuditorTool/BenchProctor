// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller({ path: "warehouse-sync", scope: Scope.DEFAULT })
export class NormalizePolicy {
  @Post("normalizePolicy")
  async normalizePolicy(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const blurb = (req.query.id as string) || "";
    const restock = Buffer.from(blurb, "hex").toString();
    fs.createReadStream("/var/app/data/" + restock).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
