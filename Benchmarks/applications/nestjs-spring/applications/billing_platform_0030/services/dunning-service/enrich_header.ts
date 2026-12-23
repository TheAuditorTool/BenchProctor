// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller()
export class EnrichHeader {
  @Post()
  async enrichHeader(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = "/var/app/data/" + path.basename(snippet);
    fs.createReadStream(remittance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
