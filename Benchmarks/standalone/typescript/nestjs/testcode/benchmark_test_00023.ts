// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("purchases")
@UseFilters(FailureFilter)
export class SubmitPurchasesController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  async submitPurchases(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = userInput != null ? userInput : '';
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    const cell = String(processed);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}

@Module({ controllers: [SubmitPurchasesController] })
export class SubmitPurchasesModule {}
