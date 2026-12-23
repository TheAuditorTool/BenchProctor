// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller("deploy-service")
export class ReconcileReceipt {
  @Post("reconcileReceipt")
  async reconcileReceipt(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const headline = (req.headers.accept as string) || "";
    fs.createReadStream("/var/app/data/" + headline).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
