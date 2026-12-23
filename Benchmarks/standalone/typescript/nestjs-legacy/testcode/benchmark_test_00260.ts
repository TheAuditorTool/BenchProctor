// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { IsString, Matches, validateSync } from "class-validator";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "ratings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RankRatingsController {
  @Post("rank")
  @UseInterceptors(FileInterceptor("file"))
  async rankRatings(@UploadedFile() file: Express.Multer.File, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const caption = String(scaleQuery ?? "1.5");
    const tileBatch = parseFloat(String(caption));
    res.set("X-Scale", String(tileBatch));
    const data = String(userInput).replace(/\u0000/g, "");
    class RosterStrip {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%~\-]+$/)
      value!: string;
    }
    const column = new RosterStrip();
    column.value = String(data);
    const panel = validateSync(column);
    if (panel.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const extent = column.value;
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const account = xpath.evaluate("//user[name='" + extent + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    return { found: Boolean(account) };
  }
}
