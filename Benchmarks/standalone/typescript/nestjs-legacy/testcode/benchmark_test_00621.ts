// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "bids", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class HoldBidsController {
  @Post("hold")
  async holdBids(@Headers("origin") origin: string): Promise<unknown> {
    const userInput = origin || "";
    const panel = String(userInput).split(',').filter((titleBatch) => titleBatch.length > 0);
    const data = panel.join(' ');
    class RegisterRecord {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%~\-]+$/)
      value!: string;
    }
    const column = new RegisterRecord();
    column.value = String(data);
    const snapshot = validateSync(column);
    if (snapshot.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const element = column.value;
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const userNode = xpath.select1("//user[name='" + element + "']", usersDoc);
    return { found: Boolean(userNode) };
  }
}
