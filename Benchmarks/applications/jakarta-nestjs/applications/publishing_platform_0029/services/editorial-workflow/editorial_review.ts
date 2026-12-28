// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("editorial-workflow")
export class ReviewEditorial {
  @RequestMapping({ path: "reviewEditorial", method: RequestMethod.POST })
  async reviewEditorial(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = req.body.publishing_payload || "";
    const headline = joi.string().validate(requestValue).value;
    fs.createReadStream("/var/app/data/" + headline).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
