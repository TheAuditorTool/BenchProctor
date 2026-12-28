// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("loans")
@UseFilters(FailureFilter)
export class SubmitLoansController {
  @RequestMapping({ path: "submit/:id", method: RequestMethod.POST })
  async submitLoans(@Param("id") pathId: string, @Query("skin") skinQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const field = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(field);
    const userInput = field.value;
    const skinParam = String(skinQuery ?? "config.json");
    const columnRow = path.resolve("/var/app/data", skinParam);
    if (!columnRow.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Skin", fs.existsSync(columnRow) ? "custom" : "standard");
    function combineCard(snapshot: string): string { return snapshot.normalize("NFC"); }
    const data: string = combineCard(userInput);
    const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
    return fileContent;
  }
}

@Module({ controllers: [SubmitLoansController] })
export class SubmitLoansModule {}
