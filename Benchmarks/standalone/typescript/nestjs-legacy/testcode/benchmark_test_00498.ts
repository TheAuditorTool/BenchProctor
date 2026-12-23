// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller()
@UseFilters(FailureFilter)
export class SettleTermsController {
  @Post()
  async settleTerms(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const userInput = joi.string().validate(requestValue).value;
    const note = String(userInput).split(',').filter((noteSlip) => noteSlip.length > 0);
    const data = note.join(' ');
    class TabletRecord {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const remark = new TabletRecord();
    remark.value = String(data);
    const block = validateSync(remark);
    if (block.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const text = remark.value;
    childProcess.execSync("echo " + text);
    return { created: true };
  }
}

@Module({ controllers: [SettleTermsController] })
export class SettleTermsModule {}
